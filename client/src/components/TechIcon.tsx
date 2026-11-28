import React from "react";

export interface TechIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

interface SvgDef {
  viewBox: string;
  inner: string;
}

const ICONS: Record<string, SvgDef> = {
  "typescript": {
    "viewBox": "0 0 256 256",
    "inner": "<path d=\"M20 0h216c11.046 0 20 8.954 20 20v216c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0Z\" fill=\"#3178C6\"></path><path d=\"M150.518 200.475v27.62c4.492 2.302 9.805 4.028 15.938 5.179 6.133 1.151 12.597 1.726 19.393 1.726 6.622 0 12.914-.633 18.874-1.899 5.96-1.266 11.187-3.352 15.678-6.257 4.492-2.906 8.048-6.704 10.669-11.394 2.62-4.689 3.93-10.486 3.93-17.391 0-5.006-.749-9.394-2.246-13.163a30.748 30.748 0 0 0-6.479-10.055c-2.821-2.935-6.205-5.567-10.149-7.898-3.945-2.33-8.394-4.531-13.347-6.602-3.628-1.497-6.881-2.949-9.761-4.359-2.879-1.41-5.327-2.848-7.342-4.316-2.016-1.467-3.571-3.021-4.665-4.661-1.094-1.64-1.641-3.495-1.641-5.567 0-1.899.489-3.61 1.468-5.135s2.362-2.834 4.147-3.927c1.785-1.094 3.973-1.942 6.565-2.547 2.591-.604 5.471-.906 8.638-.906 2.304 0 4.737.173 7.299.518 2.563.345 5.14.877 7.732 1.597a53.669 53.669 0 0 1 7.558 2.719 41.7 41.7 0 0 1 6.781 3.797v-25.807c-4.204-1.611-8.797-2.805-13.778-3.582-4.981-.777-10.697-1.165-17.147-1.165-6.565 0-12.784.705-18.658 2.115-5.874 1.409-11.043 3.61-15.506 6.602-4.463 2.993-7.99 6.805-10.582 11.437-2.591 4.632-3.887 10.17-3.887 16.615 0 8.228 2.375 15.248 7.127 21.06 4.751 5.811 11.963 10.731 21.638 14.759a291.458 291.458 0 0 1 10.625 4.575c3.283 1.496 6.119 3.049 8.509 4.66 2.39 1.611 4.276 3.366 5.658 5.265 1.382 1.899 2.073 4.057 2.073 6.474a9.901 9.901 0 0 1-1.296 4.963c-.863 1.524-2.174 2.848-3.93 3.97-1.756 1.122-3.945 1.999-6.565 2.632-2.62.633-5.687.95-9.2.95-5.989 0-11.92-1.05-17.794-3.151-5.875-2.1-11.317-5.25-16.327-9.451Zm-46.036-68.733H140V109H41v22.742h35.345V233h28.137V131.742Z\" fill=\"#FFF\"></path>"
  },
  "javascript": {
    "viewBox": "0 0 1052 1052",
    "inner": "<path fill=\"#f0db4f\" d=\"M0 0h1052v1052H0z\"></path><path d=\"M965.9 801.1c-7.7-48-39-88.3-131.7-125.9-32.2-14.8-68.1-25.399-78.8-49.8-3.8-14.2-4.3-22.2-1.9-30.8 6.9-27.9 40.2-36.6 66.6-28.6 17 5.7 33.1 18.801 42.8 39.7 45.4-29.399 45.3-29.2 77-49.399-11.6-18-17.8-26.301-25.4-34-27.3-30.5-64.5-46.2-124-45-10.3 1.3-20.699 2.699-31 4-29.699 7.5-58 23.1-74.6 44-49.8 56.5-35.6 155.399 25 196.1 59.7 44.8 147.4 55 158.6 96.9 10.9 51.3-37.699 67.899-86 62-35.6-7.4-55.399-25.5-76.8-58.4-39.399 22.8-39.399 22.8-79.899 46.1 9.6 21 19.699 30.5 35.8 48.7 76.2 77.3 266.899 73.5 301.1-43.5 1.399-4.001 10.6-30.801 3.199-72.101zm-394-317.6h-98.4c0 85-.399 169.4-.399 254.4 0 54.1 2.8 103.7-6 118.9-14.4 29.899-51.7 26.2-68.7 20.399-17.3-8.5-26.1-20.6-36.3-37.699-2.8-4.9-4.9-8.7-5.601-9-26.699 16.3-53.3 32.699-80 49 13.301 27.3 32.9 51 58 66.399 37.5 22.5 87.9 29.4 140.601 17.3 34.3-10 63.899-30.699 79.399-62.199 22.4-41.3 17.6-91.3 17.4-146.6.5-90.2 0-180.4 0-270.9z\" fill=\"#323330\"></path>"
  },
  "html5": {
    "viewBox": "0 0 452 520",
    "inner": "<path fill=\"#e34f26\" d=\"M41 460L0 0h451l-41 460-185 52\"></path><path fill=\"#ef652a\" d=\"M226 472l149-41 35-394H226\"></path><path fill=\"#ecedee\" d=\"M226 208h-75l-5-58h80V94H84l15 171h127zm0 147l-64-17-4-45h-56l7 89 117 32z\"></path><path fill=\"#fff\" d=\"M226 265h69l-7 73-62 17v59l115-32 16-174H226zm0-171v56h136l5-56z\"></path>"
  },
  "css3": {
    "viewBox": "0 0 128 128",
    "inner": "<path fill=\"#1572B6\" d=\"M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z\"></path><path fill=\"#33A9DC\" d=\"M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z\"></path><path fill=\"#fff\" d=\"M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z\"></path><path fill=\"#EBEBEB\" d=\"M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z\"></path><path fill=\"#fff\" d=\"M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z\"></path><path fill=\"#EBEBEB\" d=\"M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z\"></path>"
  },
  "tailwind css": {
    "viewBox": "0 0 54 33",
    "inner": "<path fill=\"#38bdf8\" fillRule=\"evenodd\" d=\"M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z\" clipRule=\"evenodd\"></path>"
  },
  "react.js": {
    "viewBox": "0 0 569 512",
    "inner": "<g fill=\"none\" fillRule=\"evenodd\"><g transform=\"translate(-227, -256)\" fill=\"#58C4DC\" fillRule=\"nonzero\"><g transform=\"translate(227, 256)\"><path d=\"M285.5,201 C255.400481,201 231,225.400481 231,255.5 C231,285.599519 255.400481,310 285.5,310 C315.599519,310 340,285.599519 340,255.5 C340,225.400481 315.599519,201 285.5,201\"></path><path d=\"M568.959856,255.99437 C568.959856,213.207656 529.337802,175.68144 466.251623,150.985214 C467.094645,145.423543 467.85738,139.922107 468.399323,134.521063 C474.621631,73.0415145 459.808523,28.6686204 426.709856,9.5541429 C389.677085,-11.8291748 337.36955,3.69129898 284.479928,46.0162134 C231.590306,3.69129898 179.282771,-11.8291748 142.25,9.5541429 C109.151333,28.6686204 94.3382249,73.0415145 100.560533,134.521063 C101.102476,139.922107 101.845139,145.443621 102.708233,151.02537 C97.4493791,153.033193 92.2908847,155.161486 87.3331099,157.39017 C31.0111824,182.708821 0,217.765415 0,255.99437 C0,298.781084 39.6220545,336.307301 102.708233,361.003527 C101.845139,366.565197 101.102476,372.066633 100.560533,377.467678 C94.3382249,438.947226 109.151333,483.32012 142.25,502.434597 C153.629683,508.887578 166.52439,512.186771 179.603923,511.991836 C210.956328,511.991836 247.567589,495.487529 284.479928,465.972527 C321.372196,495.487529 358.003528,511.991836 389.396077,511.991836 C402.475265,512.183856 415.36922,508.884856 426.75,502.434597 C459.848667,483.32012 474.661775,438.947226 468.439467,377.467678 C467.897524,372.066633 467.134789,366.565197 466.291767,361.003527 C529.377946,336.347457 569,298.761006 569,255.99437\"></path></g></g></g>"
  },
  "vue.js": {
    "viewBox": "0 0 256 221",
    "inner": "<path fill=\"#41B883\" d=\"M204.8 0H256L128 220.8 0 0h97.92L128 51.2 157.44 0h47.36z\"/><path fill=\"#35495E\" d=\"M0 0l128 220.8L256 0h-51.2L128 132.48 49.92 0H0z\"/>"
  },
  "flutter": {
    "viewBox": "0 0 256 317",
    "inner": "<path fill=\"#47C5FB\" d=\"M158 0 0 158l49 48L255 0zM157 145l-85 85 49 50 49-49 85-86z\"></path><path fill=\"#00569E\" d=\"m121 280 37 37h97l-85-86z\"></path><path fill=\"#00B5F8\" d=\"m72 230 48-48 50 49-49 49z\"></path>"
  },
  "python": {
    "viewBox": "16 16 32 32",
    "inner": "<path fill=\"#387EB8\" d=\"M31.885 16c-8.124 0-7.617 3.523-7.617 3.523l.01 3.65h7.752v1.095H21.197S16 23.678 16 31.876c0 8.196 4.537 7.906 4.537 7.906h2.708v-3.804s-.146-4.537 4.465-4.537h7.688s4.32.07 4.32-4.175v-7.019S40.374 16 31.885 16zm-4.275 2.454a1.394 1.394 0 1 1 0 2.79 1.393 1.393 0 0 1-1.395-1.395c0-.771.624-1.395 1.395-1.395z\"></path><path fill=\"#FFC331\" d=\"M32.115 47.833c8.124 0 7.617-3.523 7.617-3.523l-.01-3.65H31.97v-1.095h10.832S48 40.155 48 31.958c0-8.197-4.537-7.906-4.537-7.906h-2.708v3.803s.146 4.537-4.465 4.537h-7.688s-4.32-.07-4.32 4.175v7.019s-.656 4.247 7.833 4.247zm4.275-2.454a1.393 1.393 0 0 1-1.395-1.395 1.394 1.394 0 1 1 1.395 1.395z\"></path>"
  },
  "java": {
    "viewBox": "0 0 256 346",
    "inner": "<path d=\"M83 267s-14 8 9 11c27 3 41 2 71-3 0 0 8 5 19 9-67 29-153-2-99-17M74 230s-15 11 8 13c29 3 52 3 92-4 0 0 6 5 15 8-82 24-173 2-115-17\" fill=\"#5382A1\"></path><path d=\"M144 166c17 19-4 36-4 36s42-22 22-49c-18-26-32-38 44-82 0 0-119 29-62 95\" fill=\"#E76F00\"></path><path d=\"M233 295s10 8-10 15c-39 12-163 15-197 0-12-5 11-13 18-14l12-2c-14-9-89 19-38 28 138 22 251-10 215-27\" fill=\"#5382A1\"></path><path d=\"M162 0s36 36-34 91c-56 45-12 70 0 99-32-30-56-56-40-80 23-35 89-53 74-110\" fill=\"#E76F00\"></path>"
  },
  "c": {
    "viewBox": "0 0 306 345",
    "inner": "<path fill=\"#00599C\" d=\"M302.107 258.262c2.401-4.159 3.893-8.845 3.893-13.053V99.139c0-4.207-1.49-8.892-3.892-13.051L153 172.175l149.107 86.087Z\"></path><path fill=\"#004482\" d=\"m166.25 341.193 126.5-73.034c3.644-2.104 6.956-5.737 9.357-9.897L153 172.175 3.893 258.263c2.4 4.159 5.714 7.793 9.357 9.896l126.5 73.034c7.287 4.208 19.213 4.208 26.5 0Z\"></path><path fill=\"#659AD2\" d=\"M302.108 86.087c-2.402-4.16-5.715-7.793-9.358-9.897L166.25 3.156c-7.287-4.208-19.213-4.208-26.5 0L13.25 76.19C5.962 80.397 0 90.725 0 99.14v146.069c0 4.208 1.491 8.894 3.893 13.053L153 172.175l149.108-86.088Z\"></path><path fill=\"#fff\" d=\"M153 274.175c-56.243 0-102-45.757-102-102s45.757-102 102-102c36.292 0 70.139 19.53 88.331 50.968l-44.143 25.544c-9.105-15.736-26.038-25.512-44.188-25.512-28.122 0-51 22.878-51 51 0 28.121 22.878 51 51 51 18.152 0 35.085-9.776 44.191-25.515l44.143 25.543c-18.192 31.441-52.04 50.972-88.334 50.972Z\"></path>"
  },
  "c++": {
    "viewBox": "0 0 256 288",
    "inner": "<path fill=\"#649AD2\" d=\"M255.987 84.59c-.002-4.837-1.037-9.112-3.13-12.781-2.054-3.608-5.133-6.632-9.261-9.023-34.08-19.651-68.195-39.242-102.264-58.913-9.185-5.303-18.09-5.11-27.208.27-13.565 8-81.48 46.91-101.719 58.632C4.071 67.6.015 74.984.013 84.58 0 124.101.013 163.62 0 203.141c0 4.73.993 8.923 2.993 12.537 2.056 3.717 5.177 6.824 9.401 9.269 20.24 11.722 88.164 50.63 101.726 58.631 9.121 5.382 18.027 5.575 27.215.27 34.07-19.672 68.186-39.262 102.272-58.913 4.224-2.444 7.345-5.553 9.401-9.267 1.997-3.614 2.992-7.806 2.992-12.539 0 0 0-79.018-.013-118.539\"></path><path fill=\"#004482\" d=\"m128.392 143.476-125.4 72.202c2.057 3.717 5.178 6.824 9.402 9.269 20.24 11.722 88.164 50.63 101.726 58.631 9.121 5.382 18.027 5.575 27.215.27 34.07-19.672 68.186-39.262 102.272-58.913 4.224-2.444 7.345-5.553 9.401-9.267l-124.616-72.192\"></path><path fill=\"#FFF\" d=\"M249.135 148.636h-9.738v9.74h-9.74v-9.74h-9.737V138.9h9.737v-9.738h9.74v9.738h9.738v9.737ZM128 58.847c31.135 0 58.358 16.74 73.17 41.709l.444.759-37.001 21.307c-7.333-12.609-20.978-21.094-36.613-21.094-23.38 0-42.333 18.953-42.333 42.332a42.13 42.13 0 0 0 5.583 21.003c7.297 12.738 21.014 21.33 36.75 21.33 15.659 0 29.325-8.51 36.647-21.153l.241-.423 36.947 21.406c-14.65 25.597-42.228 42.851-73.835 42.851-31.549 0-59.084-17.185-73.754-42.707-7.162-12.459-11.26-26.904-11.26-42.307 0-46.95 38.061-85.013 85.014-85.013Z\"></path>"
  },
  "c#": {
    "viewBox": "0 -1.43 255.58 290.11",
    "inner": "<path fill=\"#a179dc\" d=\"M255.57 84.45c0-4.83-1.04-9.1-3.13-12.76a24.4 24.4 0 0 0-9.24-9C209.17 43.05 175.1 23.5 141.1 3.86c-9.17-5.3-18.06-5.1-27.16.27-13.54 7.98-81.35 46.83-101.55 58.53C4.06 67.5.02 74.87 0 84.44v118.37c0 4.72 1 8.9 2.99 12.51 2.05 3.72 5.17 6.82 9.38 9.26 20.21 11.7 88.02 50.55 101.56 58.53 9.11 5.38 18 5.57 27.17.27 34.02-19.64 68.08-39.2 102.1-58.81a24.33 24.33 0 0 0 9.4-9.25c1.99-3.61 2.98-7.8 2.98-12.52l-.01-118.35\"></path><path fill=\"#280068\" d=\"M128.18 143.24 2.98 215.33c2.06 3.7 5.18 6.8 9.4 9.25 20.2 11.7 88.01 50.55 101.55 58.53 9.11 5.38 18 5.57 27.17.27 34.02-19.64 68.08-39.2 102.1-58.81a24.33 24.33 0 0 0 9.4-9.25z\"></path><path fill=\"#390091\" d=\"M255.57 84.45c0-4.83-1.04-9.1-3.13-12.76l-124.26 71.55 124.41 72.07c2-3.6 2.99-7.79 3-12.51 0 0 0-78.9-.02-118.35\"></path><g fill=\"#fff\"><path d=\"M201.9 116.3v13.47h13.47v-13.48h6.73v13.48h13.48v6.73H222.1v13.48h13.48v6.74H222.1v13.47h-6.73V156.7h-13.48v13.48h-6.73V156.7h-13.48v-6.73h13.47V136.5h-13.47v-6.74h13.47v-13.48zm13.47 20.2h-13.48v13.48h13.48z\"></path><path d=\"M128.46 48.63a94.96 94.96 0 0 1 82.26 47.45l-.16-.27-41.35 23.8A47.28 47.28 0 0 0 129 96.33h-.54a47.3 47.3 0 0 0-47.3 47.3 47.08 47.08 0 0 0 6.23 23.47 47.28 47.28 0 0 0 82.29-.27l-.2.35 41.29 23.91a94.97 94.97 0 0 1-81.25 47.54h-1.06a94.96 94.96 0 0 1-95-95 95 95 0 0 1 95-95z\"></path></g>"
  },
  "go": {
    "viewBox": "0 0 207 78",
    "inner": "<g fill=\"#00ADD8\" fillRule=\"evenodd\"><path d=\"m16.2 24.1c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h35.7c.4 0 .5.3.3.6l-1.7 2.6c-.2.3-.7.6-1 .6z\"></path><path d=\"m1.1 33.3c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h45.6c.4 0 .6.3.5.6l-.8 2.4c-.1.4-.5.6-.9.6z\"></path><path d=\"m25.3 42.5c-.4 0-.5-.3-.3-.6l1.4-2.5c.2-.3.6-.6 1-.6h20c.4 0 .6.3.6.7l-.2 2.4c0 .4-.4.7-.7.7z\"></path></g>"
  },
  "dart": {
    "viewBox": "0 0 256 256",
    "inner": "<path fill=\"#01579B\" d=\"M52.209 203.791 8.413 159.995C3.218 154.67 0 147.141 0 139.782c0-3.407 1.92-8.733 3.369-11.782l40.427-84.204 8.413 159.995Z\"></path><path fill=\"#40C4FF\" d=\"M202.116 52.209 158.32 8.413C154.5 4.573 146.538 0 139.8 0c-5.796 0-11.48 1.167-15.15 3.369L43.815 43.796l158.301 8.413ZM104.418 256h106.111v-45.471l-79.16-25.276-72.422 25.276z\"></path><path fill=\"#29B6F6\" d=\"M43.796 180.209c0 13.513 1.694 16.826 8.413 23.582l6.738 6.738h151.582l-74.097-84.204-92.636-82.53V180.21Z\"></path><path fill=\"#01579B\" d=\"M178.534 43.777H43.796L210.529 210.51H256V106.093L202.097 52.19c-7.566-7.585-14.285-8.413-23.563-8.413Z\"></path>"
  },
  "sql": {
    "viewBox": "0 0 24 24",
    "inner": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"1.5\"></ellipse><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"1.5\"></path><path d=\"M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"1.5\"></path>"
  },
  "laravel": {
    "viewBox": "0 0 256 264",
    "inner": "<path d=\"m255.9 59.6.1 1.1v56.6c0 1.4-.8 2.8-2 3.5l-47.6 27.4v54.2c0 1.4-.7 2.8-2 3.5l-99.1 57-.7.4-.3.1c-.7.2-1.4.2-2.1 0l-.4-.1-.6-.3L2 206c-1.3-.8-2.1-2.2-2.1-3.6V32.7l.1-1.1.2-.4.3-.6.2-.4.4-.5.4-.3c.2 0 .3-.2.5-.3L51.6.6c1.3-.8 2.9-.8 4.1 0L105.3 29c.2 0 .3.2.4.3l.5.3c0 .2.2.4.3.5l.3.4.3.6.1.4.2 1v106l41.2-23.7V60.7c0-.4 0-.7.2-1l.1-.4.3-.7.3-.3.3-.5.5-.3.4-.4 49.6-28.5c1.2-.7 2.8-.7 4 0L254 57l.5.4.4.3.4.5.2.3c.2.2.2.5.3.7l.2.3Zm-8.2 55.3v-47l-17.3 10-24 13.7v47l41.3-23.7Zm-49.5 85v-47l-23.6 13.5-67.2 38.4v47.5l90.8-52.3ZM8.2 39.9V200l90.9 52.3v-47.5l-47.5-26.9-.4-.4c-.2 0-.3-.1-.4-.3l-.4-.4-.3-.4-.2-.5-.2-.5v-.6l-.2-.5V63.6L25.6 49.8l-17.3-10Zm45.5-31L12.4 32.8l41.3 23.7 41.2-23.7L53.7 8.9ZM75 157.3l24-13.8V39.8l-17.3 10-24 13.8v103.6l17.3-10ZM202.3 36.9 161 60.7l41.3 23.8 41.3-23.8-41.3-23.8Zm-4.1 54.7-24-13.8-17.3-10v47l24 13.9 17.3 10v-47Zm-95 106 60.6-34.5 30.2-17.3-41.2-23.8-47.5 27.4L62 174.3l41.2 23.3Z\" fill=\"#FF2D20\"></path>"
  },
  "filament": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2C8 6 6 10 6 14a6 6 0 0 0 12 0c0-4-2-8-6-12z\" fill=\"#F59E0B\"/><path d=\"M12 8c-2 2-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6z\" fill=\"#FFF\" opacity=\"0.8\"/>"
  },
  "encore": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\" fill=\"#8B5CF6\"/>"
  },
  "react native": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" fill=\"none\" stroke=\"#61DAFB\" strokeWidth=\"1.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"7\" ry=\"3\" fill=\"none\" stroke=\"#61DAFB\" strokeWidth=\"1.2\" transform=\"rotate(30 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"7\" ry=\"3\" fill=\"none\" stroke=\"#61DAFB\" strokeWidth=\"1.2\" transform=\"rotate(-30 12 12)\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\" fill=\"#61DAFB\"/>"
  },
  "node.js": {
    "viewBox": "0 0 256 292",
    "inner": "<path fill=\"#41873F\" d=\"M134.923 1.832c-4.344-2.443-9.502-2.443-13.846 0L6.787 67.801C2.443 70.244 0 74.859 0 79.745v132.208c0 4.887 2.715 9.502 6.787 11.945l114.29 65.968c4.344 2.444 9.502 2.444 13.846 0l114.29-65.968c4.344-2.443 6.787-7.058 6.787-11.945V79.745c0-4.886-2.715-9.501-6.787-11.944L134.923 1.832Z\"></path>"
  },
  "express": {
    "viewBox": "0 0 24 24",
    "inner": "<title>Express</title><path fill=\"currentColor\" d=\"M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z\"></path>"
  },
  "supabase": {
    "viewBox": "0 0 109 113",
    "inner": "<path d=\"M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z\" fill=\"#249361\"></path><path d=\"M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z\" fill=\"#3ECF8E\"></path>"
  },
  "scikit-learn": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"8\" cy=\"12\" r=\"6\" fill=\"#3B82F6\" opacity=\"0.8\"/><circle cx=\"16\" cy=\"12\" r=\"6\" fill=\"#F59E0B\" opacity=\"0.8\"/>"
  },
  "tensorflow": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L3 7v10l9 5 9-5V7l-9-5zm0 3.2L18.5 8 12 11.6 5.5 8 12 5.2zM5 9.7l6 3.3v7.3l-6-3.3V9.7zm14 7.3l-6 3.3V13l6-3.3v7.3z\" fill=\"#FF6F00\"/>"
  },
  "pytorch": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L4 6v12l8 4 8-4V6l-8-4z\" fill=\"none\" stroke=\"#EE4C2C\" strokeWidth=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#EE4C2C\"/>"
  },
  "docker": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M2 13h20c0 4-3 7-8 7H8c-5 0-7-4-7-7h1zm2-3h3v2H4v-2zm4 0h3v2H8v-2zm4 0h3v2h-3v-2zm4 0h3v2h-3v-2zm-8-3h3v2H8V7zm4 0h3v2h-3V7z\" fill=\"#2496ED\"/>"
  },
  "git": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M2.6 10.6L10.6 2.6a2 2 0 0 1 2.8 0l8 8a2 2 0 0 1 0 2.8l-8 8a2 2 0 0 1-2.8 0l-8-8a2 2 0 0 1 0-2.8z\" fill=\"#F05032\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#FFF\"/><circle cx=\"8\" cy=\"12\" r=\"1.5\" fill=\"#FFF\"/><path d=\"M8 12h4\" stroke=\"#FFF\" strokeWidth=\"1.5\"/>"
  },
  "github": {
    "viewBox": "0 0 24 24",
    "inner": "<path fill=\"currentColor\" fillRule=\"evenodd\" clipRule=\"evenodd\" d=\"M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z\"/>"
  },
  "postman": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#FF6C37\"/><path d=\"M7 12l3 3 7-7\" stroke=\"#FFF\" strokeWidth=\"2\" fill=\"none\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/>"
  },
  "figma": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M8 2h4v4H8z\" fill=\"#F24E1E\"/><path d=\"M12 2h4a4 4 0 0 1 0 8h-4V2z\" fill=\"#FF7262\"/><path d=\"M12 10h4a4 4 0 1 1-4 4v-4z\" fill=\"#1ABCFE\"/><path d=\"M8 10h4v4H8a4 4 0 1 1 0-8z\" fill=\"#A259FF\"/><path d=\"M8 18a4 4 0 0 1 4-4v4a4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z\" fill=\"#0ACF83\"/>"
  },
  "fastapi": {
    "viewBox": "0 0 128 128",
    "inner": "<circle cx=\"64\" cy=\"64\" r=\"64\" fill=\"#009688\"/><path fill=\"#FFF\" d=\"M60.6 115.3v-40.1H38.3L70.4 12.7v40.2h21.5L60.6 115.3z\"/>"
  },
  "flask": {
    "viewBox": "0 0 128 128",
    "inner": "<path d=\"M50 14h28M56 14v36L26 100c-5 9 1 16 10 16h56c9 0 15-7 10-16L72 50V14\" stroke=\"currentColor\" strokeWidth=\"8\" strokeLinecap=\"round\" strokeLinejoin=\"round\" fill=\"none\"/><path d=\"M40 84h48l12 20c3 6 0 8-6 8H34c-6 0-9-2-6-8l12-20z\" fill=\"currentColor\" opacity=\"0.8\"/>"
  },
  "rest api": {
    "viewBox": "0 0 128 128",
    "inner": "<rect width=\"128\" height=\"128\" rx=\"20\" fill=\"#0EA5E9\"/><path d=\"M46 34c-10 0-12 6-12 14v6c0 6-4 10-10 10 6 0 10 4 10 10v6c0 8 2 14 12 14M82 34c10 0 12 6 12 14v6c0 6 4 10 10 10-6 0-10 4-10 10v6c0 8-2 14-12 14\" stroke=\"#FFF\" strokeWidth=\"7\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/><circle cx=\"64\" cy=\"64\" r=\"5\" fill=\"#FFF\"/>"
  },
  "pandas": {
    "viewBox": "0 0 128 128",
    "inner": "<path fill=\"#150458\" d=\"M23 16h20v96H23zM54 48h20v64H54zM85 72h20v40H85z\"/><circle cx=\"64\" cy=\"28\" r=\"10\" fill=\"#E70488\"/><circle cx=\"95\" cy=\"52\" r=\"10\" fill=\"#FFCA00\"/>"
  },
  "numpy": {
    "viewBox": "0 0 128 128",
    "inner": "<rect width=\"128\" height=\"128\" rx=\"20\" fill=\"#013243\"/><path d=\"M34 94V34l28 30v30L34 94zm32 0V64l28-30v60L66 94z\" fill=\"#4DABCF\"/>"
  },
  "postgresql": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2C6.5 2 2 6.5 2 12c0 4.5 3 8.3 7 9.5V14H7v-2h2v-1.5C9 8.6 10.2 7 12.5 7H14v2h-1.5c-.8 0-1 .4-1 1V12h2.5l-.5 2H11.5v7.5c4-.8 7.5-4.5 7.5-9.5 0-5.5-4.5-10-10-10z\" fill=\"#336791\"/>"
  },
  "mysql": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M2 18c4-1 8-5 9-9 1 4 5 8 9 9H2z\" fill=\"#00758F\"/>"
  },
  "redis": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5\" stroke=\"#DC382D\" strokeWidth=\"2\" fill=\"none\" strokeLinejoin=\"round\"/>"
  },
  "sqlite": {
    "viewBox": "0 0 24 24",
    "inner": "<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\" fill=\"#003B57\"/><path d=\"M4 6v12c0 1.6 3.6 3 8 3s8-1.4 8-3V6\" fill=\"none\" stroke=\"#003B57\" strokeWidth=\"2\"/>"
  },
  "cursor": {
    "viewBox": "0 0 24 24",
    "inner": "<title>Cursor</title><path fill=\"currentColor\" d=\"M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23\"></path>"
  },
  "hermes agent": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L4 7v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V7l-8-5z\" fill=\"none\" stroke=\"#246BFD\" strokeWidth=\"2\"/><path d=\"M8 11l3 3 5-5\" fill=\"none\" stroke=\"#246BFD\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/><path d=\"M2 8l4-2M22 8l-4-2M2 13l4 1M22 13l-4 1\" stroke=\"#246BFD\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "claude code": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6-6.2-4.5-6.2 4.5 2.4-7.6L2 9.6h7.6z\" fill=\"#D97706\"/><path d=\"M8 12l-3 3 3 3M16 12l3 3-3 3\" stroke=\"#FFF\" strokeWidth=\"1.5\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/>"
  },
  "aider": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M7 8l-4 4 4 4M17 8l4 4-4 4M13 5l-2 14\" stroke=\"#10B981\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/>"
  },
  "openhands": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 12 0v-3a2 2 0 0 0-4 0\" fill=\"none\" stroke=\"#3B82F6\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/>"
  },
  "goose": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M4 18c2-4 5-6 9-6h3l4-4h2v3l-3 3v2c0 4-3 7-8 7H4v-5z\" fill=\"#F59E0B\"/><circle cx=\"18\" cy=\"7\" r=\"1\" fill=\"#000\"/>"
  },
  "model context protocol": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#8B5CF6\"/><circle cx=\"4\" cy=\"6\" r=\"2\" fill=\"#8B5CF6\"/><circle cx=\"20\" cy=\"6\" r=\"2\" fill=\"#8B5CF6\"/><circle cx=\"4\" cy=\"18\" r=\"2\" fill=\"#8B5CF6\"/><circle cx=\"20\" cy=\"18\" r=\"2\" fill=\"#8B5CF6\"/><path d=\"M6 7.5l4 3M18 7.5l-4 3M6 16.5l4-3M18 16.5l-4-3\" stroke=\"#8B5CF6\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "browser-use": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"2\" y=\"3\" width=\"20\" height=\"18\" rx=\"3\" fill=\"none\" stroke=\"#EC4899\" strokeWidth=\"2\"/><path d=\"M2 8h20M6 5.5h.01M9 5.5h.01M12 5.5h.01\" stroke=\"#EC4899\" strokeWidth=\"2\" strokeLinecap=\"round\"/><path d=\"M11 12l5 3-2.5 1 2 3-1.5 1-2-3-1.5 2V12z\" fill=\"#EC4899\"/>"
  },
  "stagehand": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\" fill=\"none\" stroke=\"#6366F1\" strokeWidth=\"2\"/><path d=\"M2 10h20M6 5l3 5M12 5l3 5M18 5l2 3.3\" stroke=\"#6366F1\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "openclaw": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2v6M7 8l-3 4 3 6h10l3-6-3-4H7z\" fill=\"none\" stroke=\"#EF4444\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/><circle cx=\"12\" cy=\"13\" r=\"2\" fill=\"#EF4444\"/>"
  },
  "n8n": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"6\" cy=\"12\" r=\"3\" fill=\"#EA4B71\"/><circle cx=\"18\" cy=\"7\" r=\"3\" fill=\"#EA4B71\"/><circle cx=\"18\" cy=\"17\" r=\"3\" fill=\"#EA4B71\"/><path d=\"M9 12h3l3-5M12 12l3 5\" stroke=\"#EA4B71\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\" fill=\"none\"/>"
  },
  "obsidian": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L4 7v10l8 5 8-5V7l-8-5z\" fill=\"none\" stroke=\"#7C3AED\" strokeWidth=\"1.5\"/><path d=\"M12 2l-4 9 4 11 4-11-4-9z\" fill=\"#7C3AED\" opacity=\"0.6\"/><path d=\"M4 7l8 4 8-4M4 17l8-6 8 6\" stroke=\"#7C3AED\" strokeWidth=\"1.5\" fill=\"none\"/>"
  },
  "ponytail": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M8 4c0 3 2 5 4 5s4-2 4-5M12 9c-3 4-5 9-3 12 1 1 3 0 4-2 1-3 1-6 1-9\" stroke=\"#F43F5E\" strokeWidth=\"2\" strokeLinecap=\"round\" fill=\"none\"/>"
  },
  "qdrant": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z\" fill=\"none\" stroke=\"#DC2626\" strokeWidth=\"2\"/><path d=\"M12 6.5l4 2.3v4.4L12 15.5l-4-2.3V8.8l4-2.3z\" fill=\"#DC2626\" opacity=\"0.7\"/><path d=\"M15 15l5 5\" stroke=\"#DC2626\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "pinecone": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2c-1 2-4 5-4 9a6 6 0 0 0 12 0c0-4-3-7-4-9z\" fill=\"#047857\"/><path d=\"M12 6c-2 2-2 4-2 6a4 4 0 0 0 8 0c0-2 0-4-2-6\" stroke=\"#FFF\" strokeWidth=\"1\" fill=\"none\"/>"
  },
  "llamaparse": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z\" fill=\"none\" stroke=\"#3B82F6\" strokeWidth=\"2\"/><path d=\"M14 2v6h6M8 12h8M8 16h6\" stroke=\"#3B82F6\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "reverse engineering": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M4 12a8 8 0 0 1 14.9-4M20 12a8 8 0 0 1-14.9 4\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2\" strokeLinecap=\"round\"/><path d=\"M19 4v4h-4M5 20v-4h4\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"2\" strokeLinecap=\"round\" strokeLinejoin=\"round\"/>"
  },
  "jadx": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"5\" y=\"9\" width=\"14\" height=\"11\" rx=\"2\" fill=\"none\" stroke=\"#3DDC84\" strokeWidth=\"2\"/><circle cx=\"9\" cy=\"13\" r=\"1\" fill=\"#3DDC84\"/><circle cx=\"15\" cy=\"13\" r=\"1\" fill=\"#3DDC84\"/><path d=\"M8 5l2 4M16 5l-2 4M2 12h3M19 12h3\" stroke=\"#3DDC84\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "apktool": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\" fill=\"none\" stroke=\"#0284C7\" strokeWidth=\"2\"/><path d=\"M12 8v8M8 10l8 4M8 14l8-4\" stroke=\"#0284C7\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "burp suite": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#FF6633\"/><path d=\"M7 8h5a3 3 0 0 1 0 4H7v-4zm0 4h6a3 3 0 0 1 0 4H7v-4z\" fill=\"#FFF\"/>"
  },
  "wireshark": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M2 18c6-2 10-6 12-14 1 6 4 11 8 14H2z\" fill=\"#00508F\"/>"
  },
  "nmap": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"#0088CC\" strokeWidth=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"none\" stroke=\"#0088CC\" strokeWidth=\"1.5\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#0088CC\"/><path d=\"M12 3v18M3 12h18M12 12l6-6\" stroke=\"#0088CC\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "sqlmap": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z\" fill=\"none\" stroke=\"#EF4444\" strokeWidth=\"2\"/><path d=\"M8 10h8M8 14h5\" stroke=\"#EF4444\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "proxmox ve": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M4 7l8-4 8 4v10l-8 4-8-4V7z\" fill=\"#E57000\"/><path d=\"M12 7l4 2.5v5L12 17l-4-2.5v-5L12 7z\" fill=\"#FFF\"/>"
  },
  "vmware": {
    "viewBox": "0 0 24 24",
    "inner": "<rect x=\"2\" y=\"4\" width=\"9\" height=\"9\" rx=\"1\" fill=\"none\" stroke=\"#0095D5\" strokeWidth=\"2\"/><rect x=\"13\" y=\"4\" width=\"9\" height=\"9\" rx=\"1\" fill=\"none\" stroke=\"#0095D5\" strokeWidth=\"2\"/><rect x=\"7.5\" y=\"11\" width=\"9\" height=\"9\" rx=\"1\" fill=\"#0095D5\"/>"
  },
  "cisco": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M4 14v4M7 11v7M10 8v10M13 8v10M16 11v7M19 14v4\" stroke=\"#049FD9\" strokeWidth=\"2.5\" strokeLinecap=\"round\"/>"
  },
  "mlflow": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"6\" cy=\"12\" r=\"3\" fill=\"#0194E2\"/><circle cx=\"18\" cy=\"6\" r=\"3\" fill=\"#0194E2\"/><circle cx=\"18\" cy=\"18\" r=\"3\" fill=\"#0194E2\"/><path d=\"M8.5 10.5l7-3M8.5 13.5l7 3\" stroke=\"#0194E2\" strokeWidth=\"2\"/>"
  },
  "prometheus": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"#E6522C\" strokeWidth=\"2\"/><path d=\"M12 6c-2 3-2 5 0 7 2-2 2-4 0-7z\" fill=\"#E6522C\"/><path d=\"M9 16h6M10 18h4\" stroke=\"#E6522C\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "grafana": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"#F46800\" strokeWidth=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"#F46800\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3\" stroke=\"#F46800\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "rad": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M13 2L3 14h9l-1 8 10-12h-9l1-8z\" fill=\"none\" stroke=\"#10B981\" strokeWidth=\"2\" strokeLinejoin=\"round\"/>"
  },
  "leaflet maps": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2C6.5 2 2 6.5 2 12c0 5 4.5 9 10 10 5.5-1 10-5 10-10 0-5.5-4.5-10-10-10z\" fill=\"#199900\"/><path d=\"M12 4v16\" stroke=\"#FFF\" strokeWidth=\"1.5\" strokeLinecap=\"round\"/>"
  },
  "google gemini": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 2C12 7.5 7.5 12 2 12c5.5 0 10 4.5 10 10 0-5.5 4.5-10 10-10-5.5 0-10-4.5-10-10z\" fill=\"#4E88D4\"/>"
  },
  "openai": {
    "viewBox": "0 0 24 24",
    "inner": "<circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"#10A37F\" strokeWidth=\"2\"/><path d=\"M12 6v12M6 12h12\" stroke=\"#10A37F\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "langchain": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\" fill=\"none\" stroke=\"#1C3C3C\" strokeWidth=\"2\" strokeLinecap=\"round\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\" fill=\"none\" stroke=\"#1C3C3C\" strokeWidth=\"2\" strokeLinecap=\"round\"/>"
  },
  "aws": {
    "viewBox": "0 0 24 24",
    "inner": "<path d=\"M12 3L2 8l10 5 10-5-10-5zM2 14l10 5 10-5\" stroke=\"#FF9900\" strokeWidth=\"2\" fill=\"none\" strokeLinejoin=\"round\"/>"
  },
  "linux": {
    "viewBox": "0 0 24 24",
    "inner": "<ellipse cx=\"12\" cy=\"13\" rx=\"6\" ry=\"8\" fill=\"#FCC624\"/><ellipse cx=\"10\" cy=\"9\" r=\"1\" fill=\"#000\"/><ellipse cx=\"14\" cy=\"9\" r=\"1\" fill=\"#000\"/><path d=\"M11 11h2l-1 2z\" fill=\"#E95420\"/>"
  },
  "php": {
    "viewBox": "0 0 256 138",
    "inner": "<path d=\"M84.28 10.5c-42.34 0-76.68 26.2-76.68 58.5s34.34 58.5 76.68 58.5c15.82 0 30.55-3.66 43.08-10.02l-7.7-36.21h25.68l9.6 45.17c27.18-8.24 47.16-27.13 51.52-50.15 4.36-23.02-9.42-43.14-34.92-51.57-12.83-4.22-27.67-6.22-43.26-6.22H84.28zm-2.08 26.46h17.92c10.3 0 16.5 4.54 14.1 15.85-2.4 11.31-12.28 15.85-22.58 15.85H73.72l8.48-31.7zm108.96 0h17.92c10.3 0 16.5 4.54 14.1 15.85-2.4 11.31-12.28 15.85-22.58 15.85h-17.92l8.48-31.7z\" fill=\"#777BB4\"/>"
  },
  "bootstrap": {
    "viewBox": "0 0 256 205",
    "inner": "<path d=\"M234.3 35.8C222.1 12.7 198.8 0 165.7 0H90.3C57.2 0 33.9 12.7 21.7 35.8 9.5 59 10.3 89.4 10.3 102.5s-.8 43.5 11.4 66.7c12.2 23.1 35.5 35.8 68.6 35.8h75.4c33.1 0 56.4-12.7 68.6-35.8 12.2-23.2 11.4-53.6 11.4-66.7s.8-43.5-11.4-66.7z\" fill=\"#7952B3\"/><path d=\"M78 52h43.3c15.7 0 25.8 3.5 31.9 10 5.6 6 8.3 14.2 8.3 23.7 0 13.5-6.7 24.1-18.9 29.4 15.7 4.7 24.6 16.8 24.6 33.6 0 12.1-4.2 22.3-11.8 29.7-8.1 7.8-20.4 11.6-36.9 11.6H78V52zm25.8 54.4h15.9c7.9 0 13.5-1.7 17.1-5.1 3.5-3.3 5.4-8 5.4-14.2 0-6.1-1.8-10.7-5.4-13.9-3.6-3.2-9.2-4.9-17.1-4.9h-15.9v38.1zm0 61.2h18.3c8.8 0 15.2-1.9 19.3-5.7 4.1-3.7 6.2-9.2 6.2-16.1 0-7.2-2.1-12.8-6.3-16.6-4.1-3.8-10.6-5.8-19.4-5.8h-18.1v44.2z\" fill=\"#FFF\"/>"
  },
  "django": {
    "viewBox": "0 0 256 317",
    "inner": "<path d=\"M113.8 0h37.4v183.6c-13.8 3.5-27.1 5.3-39.8 5.3-43 0-65.7-19.4-65.7-56.1 0-38 23.8-59.5 68.1-59.5v126.7zm0 36.8c-23.7 0-33.8 11.8-33.8 30.6 0 18.5 10.1 30.2 33.8 30.2v-60.8zM218.6 77.2h37.4v145.8c0 43.8-11.5 68.5-34.6 82.2-18.7 11.1-42.5 12.5-62.8 11.8l6.3-32.9c13.7 1 29 .4 39.8-5.6 10.5-6 13.9-18.5 13.9-55.5V77.2zm-37.4-48.4c0 13.9-10.7 24.6-24.6 24.6s-24.6-10.7-24.6-24.6c0-13.9 10.7-24.6 24.6-24.6 13.9 0 24.6 10.7 24.6 24.6z\" fill=\"#092E20\"/>"
  },
  "credly": {
    "viewBox": "0 0 256 256",
    "inner": "<circle cx=\"128\" cy=\"128\" r=\"128\" fill=\"#FF6B00\"/><path d=\"M128 48c-44.18 0-80 35.82-80 80s35.82 80 80 80c32.74 0 60.97-19.74 73.16-47.93l-31.54-13.14C161.76 161.54 146.12 172 128 172c-24.26 0-44-19.74-44-44s19.74-44 44-44c18.12 0 33.76 10.46 41.62 25.07l31.54-13.14C188.97 67.74 160.74 48 128 48z\" fill=\"#FFF\"/>"
  },
};

const ALIASES: Record<string, string> = {
  "c sharp": "c#",
  "csharp": "c#",
  "c plus plus": "c++",
  "cplusplus": "c++",
  "golang": "go",
  "go lang": "go",
  "tailwindcss": "tailwind css",
  "tailwind": "tailwind css",
  "react": "react.js",
  "reactjs": "react.js",
  "nextjs": "next.js",
  "next.js": "react.js",
  "next": "react.js",
  "vuejs": "vue.js",
  "vue": "vue.js",
  "nodejs": "node.js",
  "node": "node.js",
  "scikit learn": "scikit-learn",
  "scikitlearn": "scikit-learn",
  "scikit-learn": "scikit-learn",
  "rest": "rest api",
  "rest api": "rest api",
  "laravel 12": "laravel",
  "laravel": "laravel",
  "filament v3": "filament",
  "filament": "filament",
  "encore.ts": "encore",
  "encore": "encore",
  "react native": "react native",
  "hermes": "hermes agent",
  "hermes agent": "hermes agent",
  "claude code cli": "claude code",
  "claude code": "claude code",
  "multi-cli orchestration": "hermes agent",
  "multi-cli": "hermes agent",
  "aider": "aider",
  "openhands": "openhands",
  "goose (block)": "goose",
  "goose": "goose",
  "model context protocol (mcp)": "model context protocol",
  "model context protocol": "model context protocol",
  "mcp": "model context protocol",
  "browser-use": "browser-use",
  "stagehand": "stagehand",
  "openclaw gateway": "openclaw",
  "openclaw": "openclaw",
  "n8n workflows": "n8n",
  "n8n": "n8n",
  "obsidian pkm": "obsidian",
  "obsidian": "obsidian",
  "ponytail": "ponytail",
  "multi-agent swarms": "hermes agent",
  "office agents": "hermes agent",
  "llamaparse": "llamaparse",
  "qdrant vector db": "qdrant",
  "qdrant": "qdrant",
  "pinecone": "pinecone",
  "google gemini ai": "google gemini",
  "gemini": "google gemini",
  "openai api": "openai",
  "openai": "openai",
  "langchain": "langchain",
  "reverse engineering": "reverse engineering",
  "jadx android pentest": "jadx",
  "jadx": "jadx",
  "apktool": "apktool",
  "burp suite": "burp suite",
  "wireshark": "wireshark",
  "nmap": "nmap",
  "sqlmap": "sqlmap",
  "overthewire bandit": "reverse engineering",
  "proxmox ve": "proxmox ve",
  "proxmox": "proxmox ve",
  "vmware": "vmware",
  "cisco packet tracer": "cisco",
  "cisco": "cisco",
  "mlflow": "mlflow",
  "prometheus": "prometheus",
  "grafana": "grafana",
  "rad": "rad",
  "leaflet maps": "leaflet maps",
  "leaflet": "leaflet maps",
  "aws cloud (re/start)": "aws",
  "aws": "aws",
  "linux/ubuntu server": "linux",
  "linux": "linux",
  "ubuntu": "linux",
  "gitlab ci": "git",
  "github actions": "github",
  "baserow": "postgresql",
  "nocodb": "mysql",
  "opencv": "python",
  "jupyter": "python",
  "streamlit": "python",
  "power bi": "python",
  "google looker": "python",
  "tableau": "python",
  "keras": "tensorflow",
  "haversine algorithm": "leaflet maps",
  "geolocation api": "leaflet maps",
  "php": "php",
  "bootstrap": "bootstrap",
  "django": "django",
  "credly": "credly",
  "html5/css3": "html5",
  "html5 / css3": "html5",
  "rest assured": "postman",
  "agy cli": "google gemini",
  "playwright ai": "browser-use",
  "n8n (advanced workflows)": "n8n",
  "deep research workflows": "google gemini",
  "pinecone rag": "pinecone",
  "google workspace api": "google gemini",
  "notion api": "obsidian",
  "algoritma haversine": "leaflet maps",
  "geofencing otomatis": "leaflet maps",
  "machine learning": "python",
  "deep learning": "pytorch",
  "natural language processing (nlp)": "python",
  "nlp": "python",
  "computer vision": "python",
  "tf-idf": "python",
  "mlops (mlflow autolog)": "mlflow",
  "github actions ci/cd": "github",
  "google gemini ai api": "google gemini",
  "jadx apk decompilation": "jadx",
  "network protocol reverse engineering": "wireshark",
  "penetration testing": "burp suite",
  "bloodhound": "burp suite",
  "impacket": "python",
  "windows server": "proxmox ve",
  "metasploitable 2": "linux",
  "agile development": "rad",
  "scrum methodology": "rad",
  "rapid application development (rad)": "rad",
  "sdlc": "git",
  "stlc": "rad",
  "software qa & testing": "rad",
  "unit & integration testing": "rad",
  "requirements engineering": "rad",
  "analisis & desain ui/ux": "figma",
  "git & github version control": "github",
  "analytical thinking": "hermes agent",
  "problem solving": "rad",
  "critical thinking": "hermes agent",
  "attention to detail": "rad",
  "time management": "rad",
  "teamwork & collaboration": "github",
  "leadership": "rad",
  "effective communication": "obsidian",
  "technical documentation": "obsidian",
  "adaptability": "rad",
};

export function getTechSvg(name: string): SvgDef | null {
  if (!name) return null;
  const raw = name.trim().toLowerCase();
  if (ICONS[raw]) return ICONS[raw];
  const aliased = ALIASES[raw] || ALIASES[raw.replace(/[.\s-]+/g, " ")];
  if (aliased && ICONS[aliased]) return ICONS[aliased];
  return null;
}

export function TechIcon({
  name,
  className = "h-[50%] w-[50%] shrink-0",
  style,
}: TechIconProps) {
  const icon = getTechSvg(name);

  if (!icon) {
    const letter = name ? name.trim().charAt(0).toUpperCase() : "?";
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded bg-neutral-200 dark:bg-neutral-800 text-[0.65em] font-bold text-neutral-800 dark:text-neutral-200 select-none`}
        aria-hidden="true"
        style={style}
      >
        {letter}
      </span>
    );
  }

  return (
    <svg
      className={className}
      viewBox={icon.viewBox}
      aria-hidden="true"
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      dangerouslySetInnerHTML={{ __html: icon.inner }}
    />
  );
}
