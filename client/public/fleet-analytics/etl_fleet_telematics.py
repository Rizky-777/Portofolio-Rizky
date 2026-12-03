import json
import os
import re
from datetime import datetime
import openpyxl

XLSX_PATH = r"C:/Users/rizky/.gemini/antigravity/brain/abdfb634-9a0d-4854-ab4d-f3ef8aef96b1/.user_uploaded/media_1796295398995_9fd6a5de.xlsx"
OUT_JSON = r"c:/laragon/www/Portofolio Rizky/client/public/fleet-analytics/fleet_kpi_data.json"


def parse_duration_hours(val):
    if val is None:
        return 0.0
    s = str(val).strip()
    if not s or s == "-----":
        return 0.0
    days = 0
    if "day" in s:
        m = re.match(r"(\d+)\s+days?,\s*(.+)", s)
        if m:
            days = int(m.group(1))
            s = m.group(2).strip()
    parts = s.split(":")
    try:
        if len(parts) == 3:
            h, m_, sec = int(parts[0]), int(parts[1]), int(parts[2])
            return days * 24.0 + h + m_ / 60.0 + sec / 3600.0
        elif len(parts) == 2:
            m_, sec = int(parts[0]), int(parts[1])
            return days * 24.0 + m_ / 60.0 + sec / 3600.0
    except ValueError:
        return 0.0
    return 0.0


def classify_region(loc):
    if not loc:
        return "Other / Unknown"
    u = str(loc).upper()
    if "POOL HUMALA" in u or "WAREHOUSE HGM" in u or "BEKASI" in u or "JAWA BARAT" in u or "JAKARTA" in u or "BANTEN" in u or "TANGERANG" in u:
        return "Jabodetabek & West Java"
    if "LAMPUNG" in u:
        return "Lampung Corridor"
    if "PALEMBANG" in u or "SUMATERA SELATAN" in u or "BANYUASIN" in u:
        return "South Sumatra Corridor"
    if "JAMBI" in u or "RIAU" in u or "PEKANBARU" in u:
        return "Central Sumatra (Jambi/Riau)"
    if "MEDAN" in u or "SUMATERA UTARA" in u or "ASAHAN" in u or "ACEH" in u or "SIMALUNGUN" in u or "LABUHAN" in u or "SIANTAR" in u:
        return "North Sumatra & Aceh"
    if "BENGKULU" in u or "SUMATERA BARAT" in u or "PADANG" in u:
        return "West Sumatra & Bengkulu"
    return "Other / Transit"


def main():
    wb = openpyxl.load_workbook(XLSX_PATH, data_only=True)

    # Build anonymization maps
    unit_map = {}
    driver_map = {}

    def anon_unit(plate):
        p = str(plate or "").strip()
        if not p or p == "-----":
            return "UNIT-UNK"
        if p not in unit_map:
            unit_map[p] = f"UNIT-{len(unit_map) + 1:02d}"
        return unit_map[p]

    def anon_driver(name):
        d = str(name or "").strip()
        if not d or d == "-----":
            return "UNASSIGNED"
        if d not in driver_map:
            driver_map[d] = f"DRV-{len(driver_map) + 1:02d}"
        return driver_map[d]

    # 1. Posisi Aktual
    ws_pos = wb["Posisi Aktual"]
    units = []
    missing_driver_count = 0
    zero_odometer_count = 0
    moving_count = 0
    region_counts = {}

    for r in range(2, ws_pos.max_row + 1):
        plate = ws_pos.cell(r, 2).value
        if not plate:
            continue
        driver_raw = str(ws_pos.cell(r, 3).value or "").strip()
        dt_str = str(ws_pos.cell(r, 4).value or "").strip()
        speed = float(ws_pos.cell(r, 5).value or 0.0)
        odo = float(ws_pos.cell(r, 6).value or 0.0)
        loc = re.sub(r"\s+", " ", str(ws_pos.cell(r, 7).value or "").strip())
        last_coord = str(ws_pos.cell(r, 8).value or "").strip()

        u_id = anon_unit(plate)
        d_id = anon_driver(driver_raw)
        if d_id == "UNASSIGNED":
            missing_driver_count += 1
        if odo == 0.0:
            zero_odometer_count += 1
        if speed > 0:
            moving_count += 1

        region = classify_region(loc)
        region_counts[region] = region_counts.get(region, 0) + 1

        units.append({
            "unitId": u_id,
            "driverId": d_id,
            "speedKmh": round(speed, 1),
            "odometerKm": round(odo, 1),
            "region": region,
            "locationSummary": loc.split(":")[0] if ":" in loc else region,
            "lastTimestamp": dt_str,
            "lastCoordTimestamp": last_coord,
            "status": "Moving" if speed > 0 else "Parked / Idle",
            "hasAnomaly": (d_id == "UNASSIGNED" or odo == 0.0),
        })

    # 2. Mileage (jarak tempuh)
    ws_mil = wb["jarak tempuh"]
    mileage_by_unit = {}
    total_mileage_km = 0.0
    for r in range(2, ws_mil.max_row + 1):
        plate = ws_mil.cell(r, 1).value
        if not plate:
            continue
        u_id = anon_unit(plate)
        mil = float(ws_mil.cell(r, 5).value or 0.0)
        mileage_by_unit[u_id] = round(mil, 1)
        total_mileage_km += mil

    for u in units:
        u["monthlyMileageKm"] = mileage_by_unit.get(u["unitId"], 0.0)

    # 3. Trip Monitoring (parent rows have integer No like '1', '2', sub-trips have '1.1')
    ws_trip = wb["Trip Monitoring"]
    parent_trips = 0
    sub_trips = 0
    total_trip_hours = 0.0
    total_drive_hours = 0.0
    total_park_hours_in_trip = 0.0
    route_stats = {}

    for r in range(2, ws_trip.max_row + 1):
        no_val = str(ws_trip.cell(r, 1).value or "").strip()
        if not no_val:
            continue
        route_name = re.sub(r"\s+", " ", str(ws_trip.cell(r, 4).value or "").strip())
        dur_total = parse_duration_hours(ws_trip.cell(r, 10).value)
        dur_drive = parse_duration_hours(ws_trip.cell(r, 11).value)
        dur_park = parse_duration_hours(ws_trip.cell(r, 12).value)

        if "." in no_val:
            sub_trips += 1
            if route_name:
                if route_name not in route_stats:
                    route_stats[route_name] = {"route": route_name, "trips": 0, "driveHours": 0.0, "parkHours": 0.0}
                route_stats[route_name]["trips"] += 1
                route_stats[route_name]["driveHours"] += dur_drive
                route_stats[route_name]["parkHours"] += dur_park
        else:
            parent_trips += 1
            total_trip_hours += dur_total
            total_drive_hours += dur_drive
            total_park_hours_in_trip += dur_park

    top_routes = sorted(route_stats.values(), key=lambda x: x["trips"], reverse=True)[:10]
    for rt in top_routes:
        rt["driveHours"] = round(rt["driveHours"], 1)
        rt["parkHours"] = round(rt["parkHours"], 1)

    # 4. Dwell-Time / Parking buckets
    parking_buckets = [
        ("Parkir 1 Jam", "1–2 Hours"),
        ("Parkir 2 Jam", "2–3 Hours"),
        ("Parkir 3 Jam", "3–4 Hours"),
        ("Parkir 4 Jam", "4–5 Hours"),
        ("Parkir diatas 5 Jam", ">5 Hours"),
    ]
    dwell_summary = []
    total_dwell_events = 0
    total_dwell_hours = 0.0

    for sheet_name, label in parking_buckets:
        ws_p = wb[sheet_name]
        events = 0
        hours = 0.0
        for r in range(2, ws_p.max_row + 1):
            no_val = str(ws_p.cell(r, 1).value or "").strip()
            if "." in no_val:
                events += 1
                hours += parse_duration_hours(ws_p.cell(r, 6).value)
        total_dwell_events += events
        total_dwell_hours += hours
        dwell_summary.append({
            "bucket": label,
            "events": events,
            "totalHours": round(hours, 1),
        })

    # 5. Stale GPS check in Unit latest data
    ws_lat = wb["Unit latest data"]
    stale_gps_count = 0
    for r in range(2, ws_lat.max_row + 1):
        plate = ws_lat.cell(r, 1).value
        last_coord = str(ws_lat.cell(r, 3).value or "").strip()
        if plate and last_coord.startswith("2025-"):
            stale_gps_count += 1

    top_mileage_units = sorted(
        [{"unitId": k, "mileageKm": v} for k, v in mileage_by_unit.items()],
        key=lambda x: x["mileageKm"],
        reverse=True,
    )[:10]

    payload = {
        "metadata": {
            "title": "Fleet Operations, Dwell-Time & Telematics KPI Dashboard",
            "period": "January 2026 (Anonymized PT HGM Telematics)",
            "sourceSheets": len(wb.sheetnames),
            "anonymized": True,
        },
        "kpis": {
            "totalUnits": len(units),
            "movingUnits": moving_count,
            "parkedUnits": len(units) - moving_count,
            "totalMileageKm": round(total_mileage_km, 1),
            "totalSubTrips": sub_trips,
            "parentTrips": parent_trips,
            "totalDriveHours": round(total_drive_hours, 1),
            "totalTripParkHours": round(total_park_hours_in_trip, 1),
            "totalDwellEvents": total_dwell_events,
            "totalDwellHours": round(total_dwell_hours, 1),
            "anomalies": {
                "missingDriver": missing_driver_count,
                "zeroOdometer": zero_odometer_count,
                "staleGps2025": stale_gps_count,
            },
        },
        "dwellSummary": dwell_summary,
        "regionBreakdown": [{"region": k, "count": v} for k, v in sorted(region_counts.items(), key=lambda x: x[1], reverse=True)],
        "topMileageUnits": top_mileage_units,
        "topRoutes": top_routes,
        "units": units,
    }

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    print("ETL Done! Summary:")
    print(json.dumps(payload["kpis"], indent=2))
    print("Dwell:", payload["dwellSummary"])
    print("Regions:", payload["regionBreakdown"])


if __name__ == "__main__":
    main()
