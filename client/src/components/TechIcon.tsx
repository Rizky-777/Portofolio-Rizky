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
  // Programming Languages
  "typescript": {
    viewBox: "0 0 256 256",
    inner: `<path d="M20 0h216c11.046 0 20 8.954 20 20v216c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0Z" fill="#3178C6"/><path d="M150.5 200.5v27.6c4.5 2.3 9.8 4 16 5.2 6.1 1.2 12.6 1.7 19.4 1.7 6.6 0 12.9-.6 18.9-1.9 6-1.3 11.2-3.4 15.7-6.3 4.5-2.9 8-6.7 10.7-11.4 2.6-4.7 3.9-10.5 3.9-17.4 0-5-.7-9.4-2.2-13.2a30.7 30.7 0 0 0-6.5-10.1c-2.8-2.9-6.2-5.6-10.1-7.9-4-2.3-8.4-4.5-13.3-6.6-3.6-1.5-6.9-3-9.8-4.4-2.9-1.4-5.3-2.8-7.3-4.3-2-1.5-3.6-3-4.7-4.7-1.1-1.6-1.6-3.5-1.6-5.6 0-1.9.5-3.6 1.5-5.1s2.4-2.8 4.1-3.9c1.8-1.1 4-1.9 6.6-2.5 2.6-.6 5.5-.9 8.6-.9 2.3 0 4.7.2 7.3.5 2.6.3 5.1.9 7.7 1.6a53.7 53.7 0 0 1 7.6 2.7 41.7 41.7 0 0 1 6.8 3.8v-25.8a65 65 0 0 0-13.8-3.6c-5-.8-10.7-1.2-17.1-1.2-6.6 0-12.8.7-18.7 2.1-5.9 1.4-11 3.6-15.5 6.6-4.5 3-8 6.8-10.6 11.4-2.6 4.6-3.9 10.2-3.9 16.6 0 8.2 2.4 15.2 7.1 21.1 4.8 5.8 12 10.7 21.6 14.8a291 291 0 0 1 10.6 4.6c3.3 1.5 6.1 3 8.5 4.7 2.4 1.6 4.3 3.4 5.7 5.3 1.4 1.9 2.1 4 2.1 6.4a9.9 9.9 0 0 1-1.3 5c-.9 1.5-2.2 2.8-4 4-1.7 1.1-3.9 2-6.5 2.6-2.6.6-5.7 1-9.2 1-6 0-12-1.1-17.8-3.2-5.9-2.1-11.3-5.2-16.3-9.4Zm-46-68.7H140V109H41v22.7h35.3V233h28.2V131.8Z" fill="#FFF"/>`,
  },
  "javascript": {
    viewBox: "0 0 1052 1052",
    inner: `<path fill="#f0db4f" d="M0 0h1052v1052H0z"/><path d="M965.9 801.1c-7.7-48-39-88.3-131.7-125.9-32.2-14.8-68.1-25.4-78.8-49.8-3.8-14.2-4.3-22.2-1.9-30.8 6.9-27.9 40.2-36.6 66.6-28.6 17 5.7 33.1 18.8 42.8 39.7 45.4-29.4 45.3-29.2 77-49.4-11.6-18-17.8-26.3-25.4-34-27.3-30.5-64.5-46.2-124-45-10.3 1.3-20.7 2.7-31 4-29.7 7.5-58 23.1-74.6 44-49.8 56.5-35.6 155.4 25 196.1 59.7 44.8 147.4 55 158.6 96.9 10.9 51.3-37.7 67.9-86 62-35.6-7.4-55.4-25.5-76.8-58.4-39.4 22.8-39.4 22.8-79.9 46.1 9.6 21 19.7 30.5 35.8 48.7 76.2 77.3 266.9 73.5 301.1-43.5 1.4-4 10.6-30.8 3.2-72.1zm-394-317.6h-98.4c0 85-.4 169.4-.4 254.4 0 54.1 2.8 103.7-6 118.9-14.4 29.9-51.7 26.2-68.7 20.4-17.3-8.5-26.1-20.6-36.3-37.7-2.8-4.9-4.9-8.7-5.6-9-26.7 16.3-53.3 32.7-80 49 13.3 27.3 32.9 51 58 66.4 37.5 22.5 87.9 29.4 140.6 17.3 34.3-10 63.9-30.7 79.4-62.2 22.4-41.3 17.6-91.3 17.4-146.6.5-90.2 0-180.4 0-270.9z" fill="#323330"/>`,
  },
  "python": {
    viewBox: "0 0 48 48",
    inner: `<path fill="#387EB8" d="M23.9 4c-8.1 0-7.6 3.5-7.6 3.5l.01 3.7h7.8v1.1H13.2S8 11.7 8 19.9c0 8.2 4.5 7.9 4.5 7.9h2.7V24s-.1-4.5 4.5-4.5h7.7s4.3.1 4.3-4.2V8.3S32.4 4 23.9 4zm-4.3 2.5a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"/><path fill="#FFC331" d="M24.1 44c8.1 0 7.6-3.5 7.6-3.5l-.01-3.7h-7.8v-1.1h10.8s5.2.6 5.2-7.6c0-8.2-4.5-7.9-4.5-7.9h-2.7V24s.1 4.5-4.5 4.5h-7.7s-4.3-.1-4.3 4.2v7s-.7 4.3 7.8 4.3zm4.3-2.5a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"/>`,
  },
  "php": {
    viewBox: "0 0 256 136",
    inner: `<path d="M128 0C57.3 0 0 30.4 0 68s57.3 68 128 68 128-30.4 128-68-57.3-68-128-68z" fill="#777BB3"/><path d="M72.2 40.5H41.5L25 102.5h16.2l4.8-18.2h17.8c18.5 0 29.5-8.8 33-22.1 3.5-13.3-3.8-21.7-24.6-21.7zm-4.2 26.6H50.5l4-15.3h17.5c7.8 0 11.5 2.6 9.8 8.8-1.6 6.3-6.6 6.5-13.8 6.5zm82.8-26.6h-16.2l-16.5 62h16.2l5.5-20.8h21.2l-5.5 20.8h16.2l16.5-62h-16.2l-5.5 20.8H145l5.8-20.8zm70.2 0h-30.7L203.7 102.5h16.2l4.8-18.2h17.8c18.5 0 29.5-8.8 33-22.1 3.5-13.3-3.8-21.7-24.6-21.7zm-4.2 26.6h-17.5l4-15.3h17.5c7.8 0 11.5 2.6 9.8 8.8-1.6 6.3-6.6 6.5-13.8 6.5z" fill="#FFF"/>`,
  },
  "java": {
    viewBox: "0 0 256 346",
    inner: `<path d="M83 267s-14 8 9 11c27 3 41 2 71-3 0 0 8 5 19 9-67 29-153-2-99-17M74 230s-15 11 8 13c29 3 52 3 92-4 0 0 6 5 15 8-82 24-173 2-115-17" fill="#5382A1"/><path d="M144 166c17 19-4 36-4 36s42-22 22-49c-18-26-32-38 44-82 0 0-119 29-62 95" fill="#E76F00"/><path d="M233 295s10 8-10 15c-39 12-163 15-197 0-12-5 11-13 18-14l12-2c-14-9-89 19-38 28 138 22 251-10 215-27" fill="#5382A1"/><path d="M162 0s36 36-34 91c-56 45-12 70 0 99-32-30-56-56-40-80 23-35 89-53 74-110" fill="#E76F00"/>`,
  },
  "c": {
    viewBox: "0 0 306 345",
    inner: `<path fill="#00599C" d="M302.1 258.3c2.4-4.2 3.9-8.8 3.9-13.1V99.1c0-4.2-1.5-8.9-3.9-13.1L153 172.2l149.1 86.1Z"/><path fill="#004482" d="m166.3 341.2 126.5-73c3.6-2.1 7-5.7 9.3-9.9L153 172.2 3.9 258.3c2.4 4.1 5.7 7.8 9.4 9.9l126.5 73c7.3 4.2 19.2 4.2 26.5 0Z"/><path fill="#659AD2" d="M302.1 86.1c-2.4-4.2-5.7-7.8-9.4-9.9L166.3 3.2c-7.3-4.2-19.2-4.2-26.5 0L13.3 76.2C6 80.4 0 90.7 0 99.1v146.1c0 4.2 1.5 8.9 3.9 13.1L153 172.2l149.1-86.1Z"/><path fill="#fff" d="M153 274.2c-56.2 0-102-45.8-102-102s45.8-102 102-102c36.3 0 70.1 19.5 88.3 51l-44.1 25.5c-9.1-15.7-26-25.5-44.2-25.5-28.1 0-51 22.9-51 51s22.9 51 51 51c18.2 0 35.1-9.8 44.2-25.5l44.1 25.5c-18.2 31.5-52 51-88.3 51Z"/>`,
  },
  "c++": {
    viewBox: "0 0 256 288",
    inner: `<path fill="#649AD2" d="M256 84.6c0-4.8-1-9.1-3.1-12.8-2.1-3.6-5.1-6.6-9.3-9-34.1-19.7-68.2-39.2-102.3-58.9-9.2-5.3-18.1-5.1-27.2.3-13.6 8-81.5 46.9-101.7 58.6C4.1 67.6 0 75 0 84.6 0 124.1 0 163.6 0 203.1c0 4.7 1 8.9 3 12.5 2.1 3.7 5.2 6.8 9.4 9.3 20.2 11.7 88.2 50.6 101.7 58.6 9.1 5.4 18 5.6 27.2.3 34.1-19.7 68.2-39.3 102.3-58.9 4.2-2.4 7.3-5.6 9.4-9.3 2-3.6 3-7.8 3-12.5V84.6"/><path fill="#004482" d="m128.4 143.5-125.4 72.2c2.1 3.7 5.2 6.8 9.4 9.3 20.2 11.7 88.2 50.6 101.7 58.6 9.1 5.4 18 5.6 27.2.3 34.1-19.7 68.2-39.3 102.3-58.9 4.2-2.4 7.3-5.6 9.4-9.3L128.4 143.5"/><path fill="#FFF" d="M249.1 148.6h-9.7v9.8h-9.8v-9.8h-9.7v-9.7h9.7v-9.8h9.8v9.8h9.7v9.7ZM128 58.8c31.1 0 58.4 16.8 73.2 41.8l.4.7-37 21.3c-7.3-12.6-21-21.1-36.6-21.1-23.4 0-42.3 19-42.3 42.3 0 7.6 2 14.8 5.6 21 7.3 12.8 21 21.4 36.7 21.4 15.7 0 29.3-8.5 36.7-21.2l.2-.4 37 21.4c-14.7 25.6-42.3 42.9-73.9 42.9-31.5 0-59.1-17.2-73.8-42.7-7.1-12.5-11.2-26.9-11.2-42.3 0-47 38.1-85 85-85Z"/>`,
  },
  "c#": {
    viewBox: "0 0 256 288",
    inner: `<path fill="#9B4993" d="M128 3.5 13.5 69.6v132.2L128 267.9l114.5-66.1V69.6L128 3.5z"/><path fill="#FFF" d="M128 48.6c-46.9 0-85 38.1-85 85s38.1 85 85 85c30.2 0 56.6-15.8 71.4-39.6l-34.9-20.1c-8.5 13.6-23.6 22.7-40.8 22.7-26.5 0-48-21.5-48-48s21.5-48 48-48c17.2 0 32.3 9.1 40.8 22.7l34.9-20.1C184.6 64.4 158.2 48.6 128 48.6zm54.5 63.4h10.9v10.9h10.9v-10.9h10.9v10.9H226v10.9h-10.8v10.9H226v10.9h-10.8v10.9h-10.9v-10.9h-10.9v10.9h-10.9v-10.9h-10.8v-10.9h10.8v-10.9h-10.8v-10.9h10.8V112h10.9v10.9h10.9V112zm0 21.8h-10.9v10.9h10.9v-10.9zm21.8 0h-10.9v10.9h10.9v-10.9z"/>`,
  },
  "go": {
    viewBox: "0 0 207 78",
    inner: `<g fill="#00ADD8" fillRule="evenodd"><path d="m16.2 24.1c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h35.7c.4 0 .5.3.3.6l-1.7 2.6c-.2.3-.7.6-1 .6z"/><path d="m1.1 33.3c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h45.6c.4 0 .6.3.5.6l-.8 2.4c-.1.4-.5.6-.9.6z"/><path d="m25.3 42.5c-.4 0-.5-.3-.3-.6l1.4-2.5c.2-.3.6-.6 1-.6h20c.4 0 .6.3.6.7l-.2 2.4c0 .4-.4.7-.7.7z"/></g>`,
  },
  "dart": {
    viewBox: "0 0 256 256",
    inner: `<path fill="#01579B" d="M52.2 203.8 8.4 160C3.2 154.7 0 147.1 0 139.8c0-3.4 1.9-8.7 3.4-11.8l40.4-84.2 8.4 160Z"/><path fill="#40C4FF" d="M202.1 52.2 158.3 8.4C154.5 4.6 146.5 0 139.8 0c-5.8 0-11.5 1.2-15.2 3.4L43.8 43.8l158.3 8.4ZM104.4 256h106.1v-45.5l-79.1-25.3-72.4 25.3z"/><path fill="#29B6F6" d="M43.8 180.2c0 13.5 1.7 16.8 8.4 23.6l6.7 6.7h151.6l-74.1-84.2-92.6-82.5v136.4Z"/><path fill="#01579B" d="M178.5 43.8H43.8l166.7 166.7H256V106.1L202.1 52.2c-7.6-7.6-14.3-8.4-23.6-8.4Z"/>`,
  },
  "sql": {
    viewBox: "0 0 24 24",
    inner: `<ellipse cx="12" cy="5" rx="9" ry="3" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" fill="none" stroke="#0284C7" strokeWidth="2"/>`,
  },

  // Frontend Technologies
  "html5": {
    viewBox: "0 0 452 520",
    inner: `<path fill="#e34f26" d="M41 460L0 0h451l-41 460-185 52"/><path fill="#ef652a" d="M226 472l149-41 35-394H226"/><path fill="#ecedee" d="M226 208h-75l-5-58h80V94H84l15 171h127zm0 147l-64-17-4-45h-56l7 89 117 32z"/><path fill="#fff" d="M226 265h69l-7 73-62 17v59l115-32 16-174H226zm0-171v56h136l5-56z"/>`,
  },
  "css3": {
    viewBox: "0 0 128 128",
    inner: `<path fill="#1572B6" d="M18.8 114.1L8.8 1.4h110.4l-10 112.7-45.2 12.5-45.2-12.5z"/><path fill="#33A9DC" d="M64 117.1l36.6-10.2 8.6-96.4H64v106.6z"/><path fill="#fff" d="M64 51.4h18.3l1.3-14.1H64V23.4h34.7l-.3 3.8-3.4 38.1H64V51.4z"/><path fill="#EBEBEB" d="M64.1 87.3l-.1.1-15.4-4.2-1-11h-13.8l1.9 21.7 28.4 7.9v-14.5z"/><path fill="#fff" d="M81.1 64.7l-1.6 18.5-15.5 4.2v14.4l28.4-7.9.2-2.3 2.4-26.9H81.1z"/><path fill="#EBEBEB" d="M64 23.4v13.9H30.6l-.2-3.1-.7-7-.3-3.8H64zm0 28v13.8H48.8l-.3-3.1-.6-7-.4-3.7H64z"/>`,
  },
  "tailwind css": {
    viewBox: "0 0 54 33",
    inner: `<path fill="#38bdf8" fillRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.9-5 9.5-4.1 2 .5 3.5 2 5.1 3.7C30.7 13.1 33.8 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.8 5-9.5 4.1-2.1-.5-3.5-2-5.1-3.7C36.8 3.1 33.7 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.9-5 9.5-4.1 2 .5 3.5 2 5.1 3.7 2.6 2.7 5.7 5.8 12.4 5.8 7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.9 5-9.5 4.1-2-.5-3.5-2-5.1-3.7-2.6-2.7-5.7-5.8-12.4-5.8z"/>`,
  },
  "react.js": {
    viewBox: "0 0 569 512",
    inner: `<g fill="none" fillRule="evenodd"><g transform="translate(-227, -256)" fill="#58C4DC" fillRule="nonzero"><g transform="translate(227, 256)"><path d="M285.5 201a54.5 54.5 0 1 0 0 109 54.5 54.5 0 0 0 0-109"/><path d="M569 256c0-42.8-39.6-80.3-102.7-105 1-5.6 1.6-11.1 2.1-16.5 6.3-61.5-8.5-105.9-41.6-125C389.7-11.8 337.4 3.7 284.5 46 231.6 3.7 179.3-11.8 142.3 9.6c-33.1 19.1-48 63.5-41.7 125 .5 5.4 1.3 10.9 2.1 16.4C40 175.7 0 213.2 0 256c0 42.8 39.6 80.3 102.7 105-1 5.6-1.6 11-2.1 16.5-6.3 61.5 8.5 105.8 41.7 125 37 21.3 89.3 5.8 142.2-36.5 52.9 42.3 105.2 57.8 142.2 36.5 33.1-19.1 48-63.5 41.7-125-.5-5.4-1.3-11-2.1-16.5 63.1-24.7 102.7-62.2 102.7-105"/></g></g></g>`,
  },
  "next.js": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="11" fill="#000"/><path d="M7 7.5v9M17 16.5l-6.8-9h-1.4v9h1.7v-6.2l5.5 7.2h1z" fill="#FFF"/>`,
  },
  "vue.js": {
    viewBox: "0 0 256 221",
    inner: `<path fill="#41B883" d="M204.8 0H256L128 220.8 0 0h97.92L128 51.2 157.44 0h47.36z"/><path fill="#35495E" d="M0 0l128 220.8L256 0h-51.2L128 132.48 49.92 0H0z"/>`,
  },
  "bootstrap": {
    viewBox: "0 0 256 205",
    inner: `<path d="M228.6 23.3C213.9 6.8 190.9 0 157.3 0H27.5C12.3 0 0 12.3 0 27.5v150c0 15.2 12.3 27.5 27.5 27.5h129.8c33.6 0 56.6-6.8 71.3-23.3 12.4-13.9 18.5-33.1 18.5-57.6-.1-24.6-6.2-43.8-18.5-60.8z" fill="#7952B3"/><path d="M125.7 159.2H76.4V45.8h49.3c15.2 0 26.5 3.3 33.9 9.9 6.8 6.1 10.3 14.5 10.3 25.1 0 14.8-7.7 24.6-23 29.3v.8c18.5 3.7 27.7 15.2 27.7 34.6 0 12.1-4.2 21.7-12.7 28.9-8.4 7.2-20.9 10.8-37.2 10.8zm-22.3-23.7h20.6c9.8 0 16.9-1.9 21.3-5.8 4.4-3.9 6.6-9.6 6.6-17.2 0-7.3-2.3-12.8-6.8-16.5-4.5-3.7-11.8-5.5-21.8-5.5h-19.9v45zm0-63.5h17.9c8.6 0 14.9-1.7 18.9-5.1 4-3.4 6-8.4 6-15 0-6.2-1.9-10.9-5.7-14.1-3.8-3.2-9.9-4.8-18.3-4.8h-18.8v39z" fill="#FFF"/>`,
  },
  "flutter": {
    viewBox: "0 0 256 317",
    inner: `<path fill="#47C5FB" d="M158 0 0 158l49 48L255 0zM157 145l-85 85 49 50 49-49 85-86z"/><path fill="#00569E" d="m121 280 37 37h97l-85-86z"/><path fill="#00B5F8" d="m72 230 48-48 50 49-49 49z"/>`,
  },
  "react native": {
    viewBox: "0 0 24 24",
    inner: `<rect x="6" y="2" width="12" height="20" rx="2" fill="none" stroke="#61DAFB" strokeWidth="1.5"/><ellipse cx="12" cy="12" rx="7" ry="2.8" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="7" ry="2.8" fill="none" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(-30 12 12)"/><circle cx="12" cy="12" r="1.3" fill="#61DAFB"/>`,
  },

  // Backend Technologies
  "laravel": {
    viewBox: "0 0 256 264",
    inner: `<path d="m255.9 59.6.1 1.1v56.6c0 1.4-.8 2.8-2 3.5l-47.6 27.4v54.2c0 1.4-.7 2.8-2 3.5l-99.1 57-.7.4-.3.1c-.7.2-1.4.2-2.1 0l-.4-.1-.6-.3L2 206c-1.3-.8-2.1-2.2-2.1-3.6V32.7l.1-1.1.2-.4.3-.6.2-.4.4-.5.4-.3c.2 0 .3-.2.5-.3L51.6.6c1.3-.8 2.9-.8 4.1 0L105.3 29c.2 0 .3.2.4.3l.5.3c0 .2.2.4.3.5l.3.4.3.6.1.4.2 1v106l41.2-23.7V60.7c0-.4 0-.7.2-1l.1-.4.3-.7.3-.3.3-.5.5-.3.4-.4 49.6-28.5c1.2-.7 2.8-.7 4 0L254 57l.5.4.4.3.4.5.2.3c.2.2.2.5.3.7l.2.3Zm-8.2 55.3v-47l-17.3 10-24 13.7v47l41.3-23.7Zm-49.5 85v-47l-23.6 13.5-67.2 38.4v47.5l90.8-52.3ZM8.2 39.9V200l90.9 52.3v-47.5l-47.5-26.9-.4-.4c-.2 0-.3-.1-.4-.3l-.4-.4-.3-.4-.2-.5-.2-.5v-.6l-.2-.5V63.6L25.6 49.8l-17.3-10Zm45.5-31L12.4 32.8l41.3 23.7 41.2-23.7L53.7 8.9ZM75 157.3l24-13.8V39.8l-17.3 10-24 13.8v103.6l17.3-10ZM202.3 36.9 161 60.7l41.3 23.8 41.3-23.8-41.3-23.8Zm-4.1 54.7-24-13.8-17.3-10v47l24 13.9 17.3 10v-47Zm-95 106 60.6-34.5 30.2-17.3-41.2-23.8-47.5 27.4L62 174.3l41.2 23.3Z" fill="#FF2D20"/>`,
  },
  "filament": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C8 6 6 10 6 14a6 6 0 0 0 12 0c0-4-2-8-6-12z" fill="#F59E0B"/><path d="M12 8c-2 2-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6z" fill="#FFF" opacity="0.85"/>`,
  },
  "fastapi": {
    viewBox: "0 0 128 128",
    inner: `<circle cx="64" cy="64" r="64" fill="#009688"/><path fill="#FFF" d="M60.6 115.3v-40.1H38.3L70.4 12.7v40.2h21.5L60.6 115.3z"/>`,
  },
  "flask": {
    viewBox: "0 0 24 24",
    inner: `<path d="M9 3h6M10 3v5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V3" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 16h10" stroke="#0EA5E9" strokeWidth="2"/>`,
  },
  "node.js": {
    viewBox: "0 0 256 292",
    inner: `<path fill="#41873F" d="M134.9 1.8c-4.3-2.4-9.5-2.4-13.8 0L6.8 67.8C2.4 70.2 0 74.9 0 79.7v132.2c0 4.9 2.7 9.5 6.8 11.9l114.3 66c4.3 2.4 9.5 2.4 13.8 0l114.3-66c4.3-2.4 6.8-7.1 6.8-11.9V79.7c0-4.8-2.7-9.5-6.8-11.9L134.9 1.8Z"/>`,
  },
  "express": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="4" width="20" height="16" rx="4" fill="#323330"/><path d="M6 15l3-6 3 6M7.5 12.5h3M14 9h4v6h-4M14 12h3" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" fill="none"/>`,
  },
  "django": {
    viewBox: "0 0 24 24",
    inner: `<rect width="24" height="24" rx="4" fill="#092E20"/><path d="M14 5v14h3V5h-3zm-6 4v10h3V9H8z" fill="#FFF"/>`,
  },
  "encore": {
    viewBox: "0 0 24 24",
    inner: `<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#8B5CF6"/>`,
  },
  "rest api": {
    viewBox: "0 0 128 128",
    inner: `<rect width="128" height="128" rx="20" fill="#0EA5E9"/><path d="M46 34c-10 0-12 6-12 14v6c0 6-4 10-10 10 6 0 10 4 10 10v6c0 8 2 14 12 14M82 34c10 0 12 6 12 14v6c0 6 4 10 10 10-6 0-10 4-10 10v6c0 8-2 14-12 14" stroke="#FFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="64" cy="64" r="5" fill="#FFF"/>`,
  },

  // Databases & Storage
  "mysql": {
    viewBox: "0 0 24 24",
    inner: `<path d="M18.8 6.5C17.3 4.2 14.8 3 12 3 7 3 3 7 3 12s4 9 9 9c3.2 0 6.1-1.6 7.7-4.2-1.3.4-2.8.6-4.2.4-3.5-.5-6.3-3.2-6.5-6.7 0-1.5.5-3 1.3-4.1.8-1.2 2-2.1 3.4-2.6 1.4-.5 3-.4 4.3.3.4.2.6.4.8.4z" fill="#00758F"/><circle cx="17.5" cy="8.5" r="1.5" fill="#F29111"/>`,
  },
  "postgresql": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C7 2 3.5 5.5 3.5 10c0 3 1.5 5.5 4 7v4l4-2 4 2v-4c2.5-1.5 4-4 4-7 0-4.5-3.5-8-7.5-8zm-3 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" fill="#336791"/>`,
  },
  "supabase": {
    viewBox: "0 0 109 113",
    inner: `<path d="M63.7 110.3c-2.9 3.6-8.7 1.6-8.7-3L54 40.1h45.2c8.2 0 12.8 9.5 7.7 15.9l-43.2 54.3Z" fill="#249361"/><path d="M45.3 2.1c2.9-3.6 8.7-1.6 8.7 3l.5 67.2H9.8c-8.2 0-12.8-9.5-7.7-15.9L45.3 2.1Z" fill="#3ECF8E"/>`,
  },
  "sqlite": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 6c0-2.2 3.6-4 8-4s8 1.8 8 4v12c0 2.2-3.6 4-8 4s-8-1.8-8-4V6z" fill="#003B57"/><ellipse cx="12" cy="6" rx="6" ry="2" fill="#0EA5E9"/><path d="M6 11c1.5 1 4 1.5 6 1.5s4.5-.5 6-1.5M6 15c1.5 1 4 1.5 6 1.5s4.5-.5 6-1.5" stroke="#FFF" strokeWidth="1.2" fill="none"/>`,
  },
  "mongodb": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C11.5 3 6 8.5 6 13.5c0 3.3 2.7 6 6 6.5V2zm0 20c.5-1 6-6.5 6-11.5 0-3.3-2.7-6-6-6.5V22z" fill="#47A248"/>`,
  },
  "redis": {
    viewBox: "0 0 24 24",
    inner: `<path d="M2 9l10-5 10 5-10 5L2 9zm0 5l10 5 10-5M2 14l10 5 10-5" stroke="#DC382D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M2 9l10-5 10 5-10 5L2 9z" fill="#DC382D" opacity="0.3"/>`,
  },
  "firebase": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 18L7.5 4l4 7.5L4 18zm14.5-3.5L15 2 11.5 8l7 6.5zM4 18l8 5 8-5-8-14-8 14z" fill="#FFA000"/><path d="M12 23l8-5-2.5-10.5L12 23z" fill="#FFCA28"/>`,
  },

  // AI, Machine Learning & MLOps
  "scikit-learn": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="8" cy="12" r="6" fill="#3B82F6" opacity="0.85"/><circle cx="16" cy="12" r="6" fill="#F59E0B" opacity="0.85"/><path d="M12 8a6 6 0 0 1 0 8 6 6 0 0 1 0-8z" fill="#10B981" opacity="0.6"/>`,
  },
  "tensorflow": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 3.2L18.5 8 12 11.6 5.5 8 12 5.2zM5 9.7l6 3.3v7.3l-6-3.3V9.7zm14 7.3l-6 3.3V13l6-3.3v7.3z" fill="#FF6F00"/>`,
  },
  "keras": {
    viewBox: "0 0 24 24",
    inner: `<rect width="24" height="24" rx="4" fill="#D00000"/><path d="M6 5h3v5.5l5.5-5.5h4L12.5 11 19 19h-4l-4.5-5.8V19H6V5z" fill="#FFF"/>`,
  },
  "ci/cd": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 12a4 4 0 0 1 7-2.6l1 1.2 1-1.2a4 4 0 1 1 0 5.2l-1-1.2-1 1.2A4 4 0 0 1 4 12z" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M8 12h.01M16 12h.01" stroke="#0284C7" strokeWidth="3" strokeLinecap="round"/>`,
  },
  "pytorch": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 6v12l8 4 8-4V6l-8-4z" fill="none" stroke="#EE4C2C" strokeWidth="2"/><circle cx="12" cy="12" r="3" fill="#EE4C2C"/><circle cx="16" cy="8" r="1.5" fill="#EE4C2C"/>`,
  },
  "pandas": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="4" width="4" height="16" rx="1" fill="#130654"/><rect x="10" y="8" width="4" height="12" rx="1" fill="#FFD43B"/><rect x="16" y="4" width="4" height="8" rx="1" fill="#E70488"/><circle cx="18" cy="16" r="2" fill="#130654"/>`,
  },
  "numpy": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" fill="#4DABCF"/><path d="M12 2v9l8 4.5M12 11L4 6.5" stroke="#FFF" strokeWidth="1.5"/><path d="M8 9.5v5l4 2.5v-5l-4-2.5z" fill="#013243"/>`,
  },
  "algoritma haversine": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#0284C7" strokeWidth="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" fill="none" stroke="#0284C7" strokeWidth="1.2"/><path d="M6 8c4-4 8-4 12 0" stroke="#F43F5E" strokeWidth="2" strokeDasharray="2 2" fill="none"/><circle cx="6" cy="8" r="2" fill="#F43F5E"/><circle cx="18" cy="8" r="2" fill="#10B981"/>`,
  },
  "geofencing otomatis": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="#0284C7"/><circle cx="12" cy="9" r="6.5" fill="none" stroke="#0284C7" strokeWidth="1.2" strokeDasharray="2 2"/>`,
  },
  "machine learning": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="5" cy="7" r="2" fill="#6366F1"/><circle cx="5" cy="17" r="2" fill="#6366F1"/><circle cx="12" cy="5" r="2" fill="#8B5CF6"/><circle cx="12" cy="12" r="2" fill="#8B5CF6"/><circle cx="12" cy="19" r="2" fill="#8B5CF6"/><circle cx="19" cy="8" r="2" fill="#EC4899"/><circle cx="19" cy="16" r="2" fill="#EC4899"/><path d="M7 7l3-1.5M7 7l3 4.5M7 17l3-4.5M7 17l3 1.5M14 5l3 2.5M14 12l3-3.5M14 12l3 3.5M14 19l3-2.5" stroke="#94A3B8" strokeWidth="1.2"/>`,
  },
  "deep learning": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#1E1B4B"/><circle cx="7" cy="8" r="1.5" fill="#A855F7"/><circle cx="7" cy="16" r="1.5" fill="#A855F7"/><circle cx="12" cy="6" r="1.5" fill="#38BDF8"/><circle cx="12" cy="12" r="1.5" fill="#38BDF8"/><circle cx="12" cy="18" r="1.5" fill="#38BDF8"/><circle cx="17" cy="8" r="1.5" fill="#4ADE80"/><circle cx="17" cy="16" r="1.5" fill="#4ADE80"/><path d="M8.5 8l2-1.5M8.5 8l2 3.5M8.5 16l2-3.5M8.5 16l2 1.5M13.5 6l2 1.5M13.5 12l2-3.5M13.5 12l2 3.5M13.5 18l2-1.5" stroke="#818CF8" strokeWidth="1"/>`,
  },
  "natural language processing (nlp)": {
    viewBox: "0 0 24 24",
    inner: `<path d="M21 12c0 4.4-4 8-9 8a11 11 0 0 1-4-.7L3 21l1.6-4A7.5 7.5 0 0 1 3 12c0-4.4 4-8 9-8s9 3.6 9 8z" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M7 12h2M11 10v4M15 11l2 2" stroke="#0284C7" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "computer vision": {
    viewBox: "0 0 24 24",
    inner: `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" fill="none" stroke="#2563EB" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="#2563EB" opacity="0.3"/><circle cx="12" cy="12" r="2" fill="#2563EB"/><path d="M4 4h3M20 4h-3M4 20h3M20 20h-3" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "tf-idf": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5"/><path d="M6 7h6M9 7v10M14 7h4M14 12h3M14 7v10" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round"/><rect x="6" y="14" width="2" height="3" fill="#3B82F6"/><rect x="10" y="12" width="2" height="5" fill="#10B981"/><rect x="14" y="9" width="2" height="8" fill="#F59E0B"/>`,
  },
  "mlflow": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="6" cy="12" r="3" fill="#0194E2"/><circle cx="18" cy="6" r="3" fill="#0194E2"/><circle cx="18" cy="18" r="3" fill="#0194E2"/><path d="M8.5 10.5l7-3M8.5 13.5l7 3" stroke="#0194E2" strokeWidth="2"/>`,
  },
  "prometheus": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#E6522C" strokeWidth="2"/><path d="M12 6c-2 3-2 5 0 7 2-2 2-4 0-7z" fill="#E6522C"/><path d="M9 16h6M10 18h4" stroke="#E6522C" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "grafana": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#F46800" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="#F46800"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="#F46800" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "google gemini": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" fill="url(#gemini-grad)"/><defs><linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#1BA1E3"/><stop offset="0.5" stopColor="#5B7FE8"/><stop offset="1" stopColor="#9B66E4"/></linearGradient></defs>`,
  },
  "openai": {
    viewBox: "0 0 24 24",
    inner: `<path d="M20.5 9.7a5.5 5.5 0 0 0-.5-4.4 5.6 5.6 0 0 0-4.9-2.7c-.5 0-1 .1-1.5.3A5.5 5.5 0 0 0 9.2 1.5 5.6 5.6 0 0 0 4.3 4.4a5.5 5.5 0 0 0-.5 4.4 5.5 5.5 0 0 0 .5 4.4 5.6 5.6 0 0 0 4.9 2.7c.5 0 1-.1 1.5-.3a5.5 5.5 0 0 0 4.4 1.4 5.6 5.6 0 0 0 4.9-2.9 5.5 5.5 0 0 0 .5-4.4zm-7.7 8.3a4.2 4.2 0 0 1-2.4-.7l3.2-1.9a.7.7 0 0 0 .3-.6v-4.5l1.4.8v4.3a4.2 4.2 0 0 1-2.5 2.6zm-6.6-3.8a4.2 4.2 0 0 1-.7-2.4l3.2 1.8a.7.7 0 0 0 .7 0l3.9-2.2v1.6l-3.8 2.2a4.2 4.2 0 0 1-3.3-1zm-1.8-6.1a4.2 4.2 0 0 1 1.6-1.8l.1 3.7a.7.7 0 0 0 .4.6l3.9 2.2-1.4.8-3.8-2.2a4.2 4.2 0 0 1-.8-3.3zm11.7-.5-3.9 2.2-1.4-.8 3.8-2.2a4.2 4.2 0 0 1 3.3 1 4.2 4.2 0 0 1 .7 2.4l-3.2-1.8a.7.7 0 0 0-.7 0zm2 3.6a4.2 4.2 0 0 1-1.6 1.8l-.1-3.7a.7.7 0 0 0-.4-.6L13.7 9l1.4-.8 3.8 2.2a4.2 4.2 0 0 1 .8 3.3zM10.8 13l-1.5-.9 3.9-2.2 1.5.9-3.9 2.2z" fill="#10A37F"/>`,
  },

  // Autonomous AI & Multi-CLI
  "multi-agent swarms": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="3" fill="#8B5CF6"/><circle cx="4" cy="7" r="2" fill="#06B6D4"/><circle cx="20" cy="7" r="2" fill="#EC4899"/><circle cx="6" cy="18" r="2" fill="#10B981"/><circle cx="18" cy="18" r="2" fill="#F59E0B"/><path d="M6 8l4 3M18 8l-4 3M7 17l4-3M17 17l-4-3" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "multi-cli orchestration": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="3" width="13" height="11" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5"/><path d="M5 7l2 1.5-2 1.5M9 10h2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/><rect x="9" y="10" width="13" height="11" rx="2" fill="#0F172A" stroke="#A855F7" strokeWidth="1.5"/><path d="M12 14l2 1.5-2 1.5M16 17h2" stroke="#A855F7" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "claude code": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" fill="#D97706"/><circle cx="12" cy="11" r="2" fill="#FFF"/>`,
  },
  "aider": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="4" fill="#064E3B"/><path d="M7 12l3 3 7-7" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/><path d="M7 8h2M7 16h5" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "openhands": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 3a2 2 0 0 1 2 2v6h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-6a4 4 0 0 1-4-4V9a2 2 0 0 1 2-2v-2a2 2 0 0 1 2-2h3z" fill="#0284C7"/><circle cx="12" cy="12" r="1.5" fill="#FFF"/>`,
  },
  "goose": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 3c-3 0-5 2-5 5 0 2 1 3 2 4l-4 6h14l-4-6c1-1 2-2 2-4 0-3-2-5-5-5z" fill="#0D9488"/><circle cx="10" cy="7" r="1" fill="#FFF"/><path d="M14 6l3 1-3 1" fill="#F59E0B"/>`,
  },
  "agy cli": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L2 20h20L12 2z" fill="none" stroke="#6366F1" strokeWidth="2"/><circle cx="12" cy="14" r="3" fill="#6366F1"/><path d="M12 7v3" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "model context protocol": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="3" fill="#8B5CF6"/><circle cx="4" cy="6" r="2" fill="#8B5CF6"/><circle cx="20" cy="6" r="2" fill="#8B5CF6"/><circle cx="4" cy="18" r="2" fill="#8B5CF6"/><circle cx="20" cy="18" r="2" fill="#8B5CF6"/><path d="M6 7.5l4 3M18 7.5l-4 3M6 16.5l4-3M18 16.5l-4-3" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "browser-use": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="3" width="20" height="18" rx="3" fill="none" stroke="#EC4899" strokeWidth="2"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01M12 5.5h.01" stroke="#EC4899" strokeWidth="2" strokeLinecap="round"/><path d="M11 12l5 3-2.5 1 2 3-1.5 1-2-3-1.5 2V12z" fill="#EC4899"/>`,
  },
  "stagehand": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="5" width="20" height="15" rx="2" fill="none" stroke="#6366F1" strokeWidth="2"/><path d="M2 10h20M6 5l3 5M12 5l3 5M18 5l2 3.3" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "playwright": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="8" cy="10" r="5" fill="#2EAD33"/><circle cx="16" cy="14" r="5" fill="#E53935" opacity="0.85"/><circle cx="7" cy="9" r="1.5" fill="#FFF"/><circle cx="17" cy="15" r="1.5" fill="#FFF"/>`,
  },
  "playwright ai": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="7" cy="10" r="4.5" fill="#2EAD33"/><circle cx="15" cy="14" r="4.5" fill="#E53935" opacity="0.85"/><circle cx="6.5" cy="9" r="1.3" fill="#FFF"/><circle cx="15.5" cy="14.5" r="1.3" fill="#FFF"/><path d="M19 4l.6 1.4L21 6l-1.4.6L19 8l-.6-1.4L17 6l1.4-.6L19 4z" fill="#F59E0B"/>`,
  },
  "html5/css3": {
    viewBox: "0 0 24 24",
    inner: `<path d="M3 3l1.5 15 6.5 2 6.5-2L19 3H3z" fill="#E34F26"/><path d="M11 4.5H5l1 10 5 1.5V4.5z" fill="#EF652A"/><path d="M11 4.5h6l-1 10-5 1.5V4.5z" fill="#1572B6"/><path d="M11 6.5H7.5l.3 3.5h3.2v2H8l.2 2 2.8.8v-8.3zm0 0" fill="#FFF"/><path d="M11 6.5h3.5l-.3 3.5h-3.2v2h3l-.4 3.2-2.6.8v-9.5z" fill="#FFF"/>`,
  },
  "security audit": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6.5C4 16.5 7.4 21.2 12 22c4.6-.8 8-5.5 8-10.5V5l-8-3z" fill="none" stroke="#10B981" strokeWidth="2"/><path d="M9 12l2 2 4-4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "overthewire bandit": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="4" width="20" height="16" rx="3" fill="#0F172A" stroke="#EF4444" strokeWidth="1.5"/><path d="M6 9l3 3-3 3M11 15h6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="8" r="1.5" fill="#EF4444"/>`,
  },
  "openclaw": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2v6M7 8l-3 4 3 6h10l3-6-3-4H7z" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="13" r="2" fill="#EF4444"/>`,
  },
  "n8n": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="6" cy="12" r="3" fill="#EA4B71"/><circle cx="18" cy="7" r="3" fill="#EA4B71"/><circle cx="18" cy="17" r="3" fill="#EA4B71"/><path d="M9 12h3l3-5M12 12l3 5" stroke="#EA4B71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "hermes agent": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2a5 5 0 0 1 5 5v3H7V7a5 5 0 0 1 5-5zm-7 8h14l-2 11H7L5 10z" fill="#3B82F6"/><path d="M3 5l4 3M21 5l-4 3" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "ponytail": {
    viewBox: "0 0 24 24",
    inner: `<path d="M8 4c0 3 2 5 4 5s4-2 4-5M12 9c-3 4-5 9-3 12 1 1 3 0 4-2 1-3 1-6 1-9" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" fill="none"/>`,
  },
  "obsidian": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" fill="none" stroke="#7C3AED" strokeWidth="1.5"/><path d="M12 2l-4 9 4 11 4-11-4-9z" fill="#7C3AED" opacity="0.6"/><path d="M4 7l8 4 8-4M4 17l8-6 8 6" stroke="#7C3AED" strokeWidth="1.5" fill="none"/>`,
  },
  "deep research": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="10" cy="10" r="7" fill="none" stroke="#4F46E5" strokeWidth="2"/><path d="M15 15l6 6" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round"/><path d="M8 8h4M8 11h2" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "llamaparse": {
    viewBox: "0 0 24 24",
    inner: `<path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="none" stroke="#3B82F6" strokeWidth="2"/><path d="M14 2v6h6M8 12h8M8 16h6" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "qdrant": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2z" fill="none" stroke="#DC2626" strokeWidth="2"/><path d="M12 6.5l4 2.3v4.4L12 15.5l-4-2.3V8.8l4-2.3z" fill="#DC2626" opacity="0.7"/><path d="M15 15l5 5" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "pinecone": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2c-1 2-4 5-4 9a6 6 0 0 0 12 0c0-4-3-7-4-9z" fill="#047857"/><path d="M12 6c-2 2-2 4-2 6a4 4 0 0 0 8 0c0-2 0-4-2-6" stroke="#FFF" strokeWidth="1" fill="none"/>`,
  },
  "google workspace": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="8" height="8" rx="2" fill="#4285F4"/><rect x="13" y="3" width="8" height="8" rx="2" fill="#EA4335"/><rect x="3" y="13" width="8" height="8" rx="2" fill="#FBBC05"/><rect x="13" y="13" width="8" height="8" rx="2" fill="#34A853"/>`,
  },
  "notion": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#000"/><path d="M7 6h3l6 9V6h2v12h-3l-6-9v9H7V6z" fill="#FFF"/>`,
  },

  // Cloud & DevOps
  "docker": {
    viewBox: "0 0 24 24",
    inner: `<path d="M2 13h20c0 4-3 7-8 7H8c-5 0-7-4-7-7h1zm2-3h3v2H4v-2zm4 0h3v2H8v-2zm4 0h3v2h-3v-2zm4 0h3v2h-3v-2zm-8-3h3v2H8V7zm4 0h3v2h-3V7z" fill="#2496ED"/>`,
  },
  "git": {
    viewBox: "0 0 24 24",
    inner: `<path d="M2.6 10.6L10.6 2.6a2 2 0 0 1 2.8 0l8 8a2 2 0 0 1 0 2.8l-8 8a2 2 0 0 1-2.8 0l-8-8a2 2 0 0 1 0-2.8z" fill="#F05032"/><circle cx="12" cy="12" r="2" fill="#FFF"/><circle cx="8" cy="12" r="1.5" fill="#FFF"/><path d="M8 12h4" stroke="#FFF" strokeWidth="1.5"/>`,
  },
  "github": {
    viewBox: "0 0 24 24",
    inner: `<path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A10 10 0 0 0 22 12c0-5.5-4.5-10-10-10z"/>`,
  },
  "github actions": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#2088FF" strokeWidth="2"/><path d="M12 7v5l3 3" stroke="#2088FF" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="7" r="1.5" fill="#2088FF"/><circle cx="15" cy="15" r="1.5" fill="#2088FF"/>`,
  },
  "aws": {
    viewBox: "0 0 24 24",
    inner: `<path d="M18.8 14.5c-2.8 2-6.4 3-9.8 3-4.5 0-8.6-1.8-11-4.7-.2-.2 0-.5.2-.4 3.4 2 7.4 3.1 11.5 3.1 3.2 0 6.6-.7 9.5-2.2.3-.2.6.1.4.4z" fill="#FF9900"/><path d="M19.8 13.3c-.3-.4-2-.2-3-.1-.3 0-.4-.2-.1-.4 1.7-1.1 3.7-.8 4 .1.3.9-.4 2.8-2.1 4.1-.2.2-.4.1-.3-.2.5-.9 1.7-3.1 1.5-3.5z" fill="#FF9900"/>`,
  },
  "linux": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C9 2 8 4 8 7v4c-2 1-3 3-3 6 0 3 2 4 4 4 1 0 2-1 3-1s2 1 3 1c2 0 4-1 4-4 0-3-1-5-3-6V7c0-3-1-5-4-5z" fill="#FCC624"/><circle cx="10" cy="7" r="1" fill="#000"/><circle cx="14" cy="7" r="1" fill="#000"/><path d="M10 10s1 1 2 1 2-1 2-1" stroke="#E65100" strokeWidth="1.2" fill="none"/>`,
  },
  "windows server": {
    viewBox: "0 0 24 24",
    inner: `<path d="M3 5.5L10.5 4.4v7.1H3V5.5zm8.5-1.3L21 2.8v8.7h-9.5V4.2zM3 13h7.5v7.1L3 18.9V13zm8.5 0H21v8.8l-9.5-1.4V13z" fill="#0078D7"/>`,
  },
  "proxmox ve": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 7l8-4 8 4v10l-8 4-8-4V7z" fill="#E57000"/><path d="M12 7l4 2.5v5L12 17l-4-2.5v-5L12 7z" fill="#FFF"/>`,
  },
  "vmware": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="4" width="9" height="9" rx="1" fill="none" stroke="#0095D5" strokeWidth="2"/><rect x="13" y="4" width="9" height="9" rx="1" fill="none" stroke="#0095D5" strokeWidth="2"/><rect x="7.5" y="11" width="9" height="9" rx="1" fill="#0095D5"/>`,
  },
  "postman": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="10" fill="#FF6C37"/><path d="M7 12l3 3 7-7" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "rest assured": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="#10B981"/><path d="M8 12l3 3 5-5" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "power bi": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="12" width="4" height="8" rx="1" fill="#EAB308"/><rect x="10" y="8" width="4" height="12" rx="1" fill="#CA8A04"/><rect x="16" y="4" width="4" height="16" rx="1" fill="#A16207"/>`,
  },
  "leaflet maps": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2C6.5 2 2 6.5 2 12c0 5 4.5 9 10 10 5.5-1 10-5 10-10 0-5.5-4.5-10-10-10z" fill="#199900"/><path d="M12 4v16" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "geolocation api": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#0EA5E9" strokeWidth="1.5"/><circle cx="12" cy="12" r="4" fill="#0EA5E9"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round"/>`,
  },

  // Cybersecurity & Reverse Engineering
  "reverse engineering": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 12a8 8 0 0 1 14.9-4M20 12a8 8 0 0 1-14.9 4" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round"/><path d="M19 4v4h-4M5 20v-4h4" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "jadx": {
    viewBox: "0 0 24 24",
    inner: `<rect x="5" y="9" width="14" height="11" rx="2" fill="none" stroke="#3DDC84" strokeWidth="2"/><circle cx="9" cy="13" r="1" fill="#3DDC84"/><circle cx="15" cy="13" r="1" fill="#3DDC84"/><path d="M8 5l2 4M16 5l-2 4M2 12h3M19 12h3" stroke="#3DDC84" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "apktool": {
    viewBox: "0 0 24 24",
    inner: `<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M12 8v8M8 10l8 4M8 14l8-4" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "mobsf": {
    viewBox: "0 0 24 24",
    inner: `<rect x="6" y="2" width="12" height="20" rx="2" fill="none" stroke="#10B981" strokeWidth="1.5"/><circle cx="12" cy="18" r="1" fill="#10B981"/><path d="M9 7l3 3 3-3" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "network reverse engineering": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="4" width="18" height="14" rx="2" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5"/><path d="M6 9h4M6 13h8M16 9h2" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 20h8" stroke="#38BDF8" strokeWidth="2"/>`,
  },
  "penetration testing": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#EF4444" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="#EF4444" opacity="0.3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="#EF4444" strokeWidth="2"/><circle cx="12" cy="12" r="1.5" fill="#EF4444"/>`,
  },
  "burp suite": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#FF6633"/><path d="M7 8h5a3 3 0 0 1 0 4H7v-4zm0 4h6a3 3 0 0 1 0 4H7v-4z" fill="#FFF"/>`,
  },
  "nmap": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#0088CC" strokeWidth="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="#0088CC" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="#0088CC"/><path d="M12 3v18M3 12h18M12 12l6-6" stroke="#0088CC" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "wireshark": {
    viewBox: "0 0 24 24",
    inner: `<path d="M2 18c6-2 10-6 12-14 1 6 4 11 8 14H2z" fill="#00508F"/>`,
  },
  "sqlmap": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="none" stroke="#EF4444" strokeWidth="2"/><path d="M8 10h8M8 14h5" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "bloodhound": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="8" fill="#B91C1C"/><circle cx="9" cy="10" r="1.5" fill="#FFF"/><circle cx="15" cy="10" r="1.5" fill="#FFF"/><path d="M10 15s1 1 2 1 2-1 2-1" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "impacket": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 17l6-6M8 21l6-6M14 3l7 7-4 4-7-7 4-4z" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "metasploitable": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 3L4 9v6l8 6 8-6V9l-8-6z" fill="#002B49"/><path d="M7 10l5 5 5-5M12 15V8" stroke="#0099FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "cisco": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 14v4M7 11v7M10 8v10M13 8v10M16 11v7M19 14v4" stroke="#049FD9" strokeWidth="2.5" strokeLinecap="round"/>`,
  },

  // Software Engineering Methodologies
  "agile development": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 4a8 8 0 0 1 7.8 6.2M20 12a8 8 0 0 1-7.8 7.8M4 12a8 8 0 0 1 7.8-7.8" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/><path d="M20 7v3.5h-3.5" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "scrum methodology": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="8" fill="none" stroke="#3B82F6" strokeWidth="2"/><path d="M12 6v6l4 2" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="12" r="1.5" fill="#3B82F6"/>`,
  },
  "rad": {
    viewBox: "0 0 24 24",
    inner: `<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#F59E0B"/><path d="M13 2L3 14h9l-1 8" stroke="#D97706" strokeWidth="1" fill="none"/>`,
  },
  "sdlc": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="8" fill="none" stroke="#6366F1" strokeWidth="2" strokeDasharray="4 2"/><circle cx="12" cy="4" r="2" fill="#6366F1"/><circle cx="20" cy="12" r="2" fill="#6366F1"/><circle cx="12" cy="20" r="2" fill="#6366F1"/><circle cx="4" cy="12" r="2" fill="#6366F1"/>`,
  },
  "stlc": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="#14B8A6" strokeWidth="2"/><path d="M8 12l3 3 5-5" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "software qa": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="#059669"/><path d="M9 12l2 2 4-4" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "unit testing": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="4" width="8" height="8" rx="1.5" fill="#3B82F6"/><rect x="13" y="4" width="8" height="8" rx="1.5" fill="#10B981"/><rect x="8" y="12" width="8" height="8" rx="1.5" fill="#8B5CF6"/>`,
  },
  "requirements engineering": {
    viewBox: "0 0 24 24",
    inner: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M14 2v6h6M8 13h8M8 17h6" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "figma": {
    viewBox: "0 0 24 24",
    inner: `<path d="M8 2h4v4H8z" fill="#F24E1E"/><path d="M12 2h4a4 4 0 0 1 0 8h-4V2z" fill="#FF7262"/><path d="M12 10h4a4 4 0 1 1-4 4v-4z" fill="#1ABCFE"/><path d="M8 10h4v4H8a4 4 0 1 1 0-8z" fill="#A259FF"/><path d="M8 18a4 4 0 0 1 4-4v4a4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z" fill="#0ACF83"/>`,
  },

  // Soft Skills
  "analytical thinking": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#6366F1" strokeWidth="1.5"/><circle cx="12" cy="8" r="2" fill="#6366F1"/><circle cx="8" cy="15" r="2" fill="#8B5CF6"/><circle cx="16" cy="15" r="2" fill="#EC4899"/><path d="M12 10l-3 3.5M12 10l3 3.5" stroke="#94A3B8" strokeWidth="1.5"/>`,
  },
  "problem solving": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="8" height="8" rx="1" fill="#F59E0B"/><rect x="13" y="3" width="8" height="8" rx="1" fill="#10B981"/><rect x="3" y="13" width="8" height="8" rx="1" fill="#3B82F6"/><rect x="13" y="13" width="8" height="8" rx="1" fill="#EC4899"/>`,
  },
  "critical thinking": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L3 9l9 13 9-13-9-7z" fill="none" stroke="#0284C7" strokeWidth="2"/><path d="M3 9h18M12 2v20" stroke="#0284C7" strokeWidth="1.5"/>`,
  },
  "attention to detail": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="11" cy="11" r="7" fill="none" stroke="#0D9488" strokeWidth="2"/><path d="M16 16l5 5" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round"/><circle cx="11" cy="11" r="2" fill="#0D9488"/>`,
  },
  "time management": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="13" r="8" fill="none" stroke="#D97706" strokeWidth="2"/><path d="M12 9v4l3 2" stroke="#D97706" strokeWidth="2" strokeLinecap="round"/><path d="M10 2h4M12 2v2" stroke="#D97706" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "teamwork & collaboration": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="9" cy="8" r="3" fill="#2563EB"/><circle cx="15" cy="8" r="3" fill="#3B82F6" opacity="0.8"/><path d="M3 18c0-2.8 2.2-5 5-5h2c2.8 0 5 2.2 5 5v1H3v-1zm9-5c2.8 0 5 2.2 5 5v1h4v-1c0-2.8-2.2-5-5-5h-4z" fill="#2563EB"/>`,
  },
  "leadership": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="7" fill="none" stroke="#B45309" strokeWidth="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#B45309" strokeWidth="2" strokeLinecap="round"/><polygon points="12,7 14,12 12,11 10,12" fill="#B45309"/>`,
  },
  "effective communication": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 6h12a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3V8a2 2 0 0 1 2-2z" fill="#0284C7"/><path d="M18 10h2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2l-3-2" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" fill="none"/>`,
  },
  "technical documentation": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 4v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6a2 2 0 0 0-2 2z" fill="#7C3AED"/><path d="M14 2v6h6M8 12h8M8 16h6" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "adaptability": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 2"/><circle cx="12" cy="12" r="4" fill="#10B981"/><path d="M12 3l2 2-2 2M21 12l-2 2-2-2M12 21l-2-2 2-2M3 12l2-2-2-2" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>`,
  },

  // Data & Operational Management
  "microsoft excel": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#107C41"/><path d="M7 7l4.5 5L7 17h2.5l3-3.6 3 3.6H18l-4.5-5 4.5-5H15.5L12.5 10.6 9.5 7H7z" fill="#FFF"/>`,
  },
  "google sheets": {
    viewBox: "0 0 24 24",
    inner: `<path d="M6 2h8l6 6v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#0F9D58"/><path d="M14 2v6h6" fill="#87CEAC"/><path d="M7 11h10v2H7zm0 4h10v2H7zm0-8h5v2H7z" fill="#FFF"/>`,
  },
  "google apps script": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#4285F4"/><path d="M9 10l-2 2 2 2M15 10l2 2-2 2M13 8l-2 8" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "google analytics": {
    viewBox: "0 0 24 24",
    inner: `<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2V3h2z" fill="#F9AB00"/><path d="M13 9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2V9h2z" fill="#E37400"/><circle cx="6" cy="18" r="3" fill="#E37400"/>`,
  },
  "odoo": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="10" fill="#714B67"/><circle cx="12" cy="12" r="5" fill="#FFF"/><circle cx="12" cy="12" r="2.5" fill="#714B67"/>`,
  },
  "matplotlib": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="2" fill="#11557C"/><path d="M5 17c3-8 5-8 7 0s5 8 7 0" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="17" r="2" fill="#F59E0B"/><circle cx="5" cy="17" r="1.5" fill="#10B981"/><circle cx="19" cy="17" r="1.5" fill="#EF4444"/>`,
  },
  "seaborn": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="2" fill="#374151"/><path d="M5 16c2-6 4-6 6 0s4 6 6 0" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M5 12c2-4 4-4 6 0s4 4 6 0" stroke="#F43F5E" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8"/>`,
  },
  "data cleaning": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 4h16v4H4zm0 6h16v4H4zm0 6h10v4H4z" fill="#0EA5E9" opacity="0.3"/><path d="M4 4h16v16H4z" fill="none" stroke="#0284C7" strokeWidth="1.8" rx="2"/><path d="M16 15l2-2 4 4-2 2zM15 16l-3 3 2 2 3-3z" fill="#0D9488"/><circle cx="19" cy="10" r="1.5" fill="#F59E0B"/>`,
  },
  "operational data": {
    viewBox: "0 0 24 24",
    inner: `<ellipse cx="12" cy="6" rx="8" ry="3" fill="#0284C7"/><path d="M4 6v5c0 1.66 3.58 3 8 3s8-1.34 8-3V6" fill="none" stroke="#0284C7" strokeWidth="1.8"/><path d="M4 11v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" fill="none" stroke="#0284C7" strokeWidth="1.8"/><circle cx="18" cy="17" r="4" fill="#F59E0B"/><path d="M18 15v4M16 17h4" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "kpi monitoring": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 3a9 9 0 0 0-9 9c0 3.6 2.1 6.7 5.2 8.1l1.3-2.3A6.5 6.5 0 0 1 5.5 12a6.5 6.5 0 1 1 13 0c0 2.2-.9 4.2-2.3 5.5l1.4 2.2A9 9 0 0 0 12 3z" fill="#3B82F6"/><path d="M12 12l4-4" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round"/><circle cx="12" cy="12" r="2.5" fill="#1E293B"/>`,
  },
  "etl": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="3" width="6" height="6" rx="1.5" fill="#6366F1"/><rect x="16" y="3" width="6" height="6" rx="1.5" fill="#10B981"/><rect x="9" y="15" width="6" height="6" rx="1.5" fill="#F59E0B"/><path d="M8 6h8M5 9v4l4 2M19 9v4l-4 2" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "data pipelines": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="4" cy="12" r="2.5" fill="#3B82F6"/><circle cx="12" cy="6" r="2.5" fill="#10B981"/><circle cx="12" cy="18" r="2.5" fill="#F59E0B"/><circle cx="20" cy="12" r="2.5" fill="#8B5CF6"/><path d="M6.5 12h3M14.5 6l3 4M14.5 18l3-4M6.5 12l3-4.5M6.5 12l3 4.5" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" fill="none"/>`,
  },
  "fleet analytics": {
    viewBox: "0 0 24 24",
    inner: `<path d="M3 6h11v9H3zm11 3h4l3 3v3h-7z" fill="#0284C7"/><circle cx="7" cy="17" r="2" fill="#0F172A"/><circle cx="17" cy="17" r="2" fill="#0F172A"/><path d="M9 3c4 0 6 3 6 3" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none"/>`,
  },
  "dashboard development": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="3" width="20" height="18" rx="3" fill="none" stroke="#2563EB" strokeWidth="1.8"/><path d="M2 8h20M8 8v13" stroke="#2563EB" strokeWidth="1.5"/><rect x="11" y="11" width="3" height="7" rx="1" fill="#38BDF8"/><rect x="16" y="13" width="3" height="5" rx="1" fill="#F59E0B"/><circle cx="5" cy="5.5" r="1" fill="#EF4444"/><circle cx="8" cy="5.5" r="1" fill="#10B981"/>`,
  },
  "report template": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="#0D9488" strokeWidth="1.8"/><path d="M8 7h8M8 11h8M8 15h4" stroke="#0D9488" strokeWidth="2" strokeLinecap="round"/><rect x="14" y="14" width="3" height="4" fill="#F59E0B"/>`,
  },
  "business process mapping": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="9" width="5" height="5" rx="1" fill="#3B82F6"/><polygon points="12,3 15,6 12,9 9,6" fill="#F59E0B"/><circle cx="20" cy="11.5" r="3" fill="#10B981"/><path d="M7 11.5h2M12 9v2.5h5" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>`,
  },
  "data governance": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="#047857"/><path d="M12 8v5M12 16h.01" stroke="#FFF" strokeWidth="2.2" strokeLinecap="round"/>`,
  },
  "needs assessment": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="10" cy="10" r="7" fill="none" stroke="#7C3AED" strokeWidth="2"/><path d="M15 15l6 6" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round"/><path d="M8 10l1.5 1.5 3-3" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "user training": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="12" rx="2" fill="none" stroke="#0284C7" strokeWidth="1.8"/><path d="M8 19l4-4 4 4" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="8" r="2.5" fill="#F59E0B"/>`,
  },
  "data analysis": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="11" cy="11" r="7" fill="none" stroke="#2563EB" strokeWidth="2"/><path d="M16 16l5 5" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round"/><rect x="8" y="11" width="1.5" height="3" fill="#3B82F6"/><rect x="10.5" y="9" width="1.5" height="5" fill="#10B981"/><rect x="13" y="7" width="1.5" height="7" fill="#F59E0B"/>`,
  },
  "data visualization": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="14" width="4" height="7" rx="1" fill="#3B82F6"/><rect x="10" y="8" width="4" height="13" rx="1" fill="#10B981"/><rect x="17" y="3" width="4" height="18" rx="1" fill="#F59E0B"/>`,
  },
  "data storytelling": {
    viewBox: "0 0 24 24",
    inner: `<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="none" stroke="#8B5CF6" strokeWidth="1.8"/><path d="M8 12l2.5-2.5 2 2 3.5-3.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },

  // Software Testing & QA Engineering
  "black-box testing": {
    viewBox: "0 0 24 24",
    inner: `<rect x="5" y="5" width="14" height="14" rx="2.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8"/><path d="M2 12h3M19 12h3" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round"/><path d="M10 9l3 3-3 3" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "functional testing": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="9" fill="none" stroke="#10B981" strokeWidth="2"/><path d="M8 12l3 3 5-5" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "performance testing": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 4a8 8 0 0 0-8 8c0 2.2.9 4.2 2.3 5.7L8 16a5.5 5.5 0 1 1 8 0l1.7 1.7A8 8 0 0 0 12 4z" fill="#F59E0B"/><path d="M12 12l3-4" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round"/><circle cx="12" cy="12" r="2" fill="#0F172A"/>`,
  },
  "vulnerability testing": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="none" stroke="#EF4444" strokeWidth="2"/><circle cx="12" cy="11" r="3" fill="#EF4444"/><path d="M12 8v3M10 13l4-4" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>`,
  },
  "user acceptance testing (uat)": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="9" cy="8" r="3.5" fill="#3B82F6"/><path d="M3 18c0-3 2.5-5 6-5s6 2 6 5" fill="#3B82F6"/><circle cx="17" cy="14" r="5" fill="#10B981"/><path d="M15 14l1.5 1.5 2.5-2.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "equivalence partitioning": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="#6366F1" strokeWidth="1.8"/><path d="M9 4v16M15 4v16" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 2"/><path d="M6 12h.01M12 12h.01M18 12h.01" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"/>`,
  },
  "boundary value analysis": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 18h16M4 6v12M20 6v12" stroke="#0F172A" strokeWidth="2"/><path d="M9 10l3 4 3-4" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/><circle cx="4" cy="12" r="2.5" fill="#10B981"/><circle cx="20" cy="12" r="2.5" fill="#F59E0B"/><circle cx="12" cy="12" r="2.5" fill="#EF4444"/>`,
  },
  "test case design": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="#2563EB" strokeWidth="1.8"/><path d="M8 7h8M8 11h5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round"/><rect x="8" y="15" width="2.5" height="2.5" rx="0.5" fill="#10B981"/><path d="M12 16.5h4" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round"/>`,
  },
  "test scenario": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="5" cy="6" r="2.5" fill="#3B82F6"/><circle cx="19" cy="6" r="2.5" fill="#10B981"/><circle cx="12" cy="18" r="2.5" fill="#F59E0B"/><path d="M7 7.5l3.5 8M17 7.5l-3.5 8M7.5 6h9" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" fill="none"/>`,
  },
  "bug identification": {
    viewBox: "0 0 24 24",
    inner: `<ellipse cx="12" cy="14" rx="4" ry="5" fill="#EF4444"/><circle cx="12" cy="7" r="2.5" fill="#0F172A"/><path d="M7 11l-3-2M7 14H3M7 17l-3 2M17 11l3-2M17 14h4M17 17l3 2" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="14" r="1.5" fill="#FFF"/>`,
  },
  "regression testing": {
    viewBox: "0 0 24 24",
    inner: `<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 3v5h5" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 12l2 2 4-4" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "load testing": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="14" width="16" height="6" rx="2" fill="#334155"/><path d="M12 4v7M9 8l3 3 3-3" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M7 17h10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round"/>`,
  },
  "automated api testing": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="5" width="8" height="6" rx="1.5" fill="#0284C7"/><rect x="14" y="5" width="8" height="6" rx="1.5" fill="#10B981"/><path d="M10 8h4" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round"/><path d="M7 11v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-5" fill="none" stroke="#64748B" strokeWidth="1.8"/><circle cx="12" cy="18" r="1.5" fill="#F59E0B"/>`,
  },
  "dashboard qa": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="#059669" strokeWidth="2"/><path d="M3 9h18" stroke="#059669" strokeWidth="1.5"/><path d="M8 14l2.5 2.5 5.5-5.5" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "powershell": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="3" width="20" height="18" rx="2.5" fill="#012456" stroke="#0284C7" strokeWidth="1.5"/><path d="M6 8l4 4-4 4M12 16h6" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "owasp top 10": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2L4 5v6c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V5l-8-3z" fill="#B91C1C"/><path d="M9 10h1.5v6H9zm4 0h3v6h-3z" fill="#FFF"/><path d="M12 8a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill="#F59E0B"/>`,
  },
  "nuclei": {
    viewBox: "0 0 24 24",
    inner: `<ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="#6366F1" strokeWidth="1.6" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="#06B6D4" strokeWidth="1.6" transform="rotate(-35 12 12)"/><circle cx="12" cy="12" r="3.2" fill="#0EA5E9"/><circle cx="12" cy="12" r="1.2" fill="#FFF"/>`,
  },
  "axe-core": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="12" cy="12" r="10.5" fill="#1D4ED8"/><circle cx="12" cy="6.8" r="1.6" fill="#FFF"/><path d="M6.5 9.8h11v1.7h-4.1v2.2l2.1 4.8h-1.9l-1.6-3.7-1.6 3.7H8.5l2.1-4.8v-2.2H6.5V9.8z" fill="#FFF"/>`,
  },
  "lighthouse cwv": {
    viewBox: "0 0 24 24",
    inner: `<path d="M12 2l4.5 3.2V8H7.5V5.2L12 2z" fill="#F44B21"/><path d="M9 8h6l1.5 13H7.5L9 8z" fill="#304FFE"/><path d="M10.2 12h3.6l.5 4H9.7l.5-4z" fill="#FFF"/><path d="M5 21h14v1.8H5z" fill="#1E293B"/>`,
  },
  "newman cli": {
    viewBox: "0 0 24 24",
    inner: `<polygon points="12,1.5 21,6.7 21,17.3 12,22.5 3,17.3 3,6.7" fill="#FF6C37"/><path d="M7.5 9.2l3.4 2.8-3.4 2.8M12.2 15.2h4.3" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "ieee 829": {
    viewBox: "0 0 24 24",
    inner: `<path d="M4 2h11l5 5v15H4V2z" fill="#00629B"/><path d="M15 2v5h5" fill="#60A5FA"/><path d="M7.5 10.5h9M7.5 14h9M7.5 17.5h6" stroke="#FFF" strokeWidth="1.7" strokeLinecap="round"/>`,
  },
  "calendarapp": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="3" fill="#FFF" stroke="#4285F4" strokeWidth="1.8"/><path d="M3 8h18" stroke="#4285F4" strokeWidth="2"/><path d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2H3V6z" fill="#4285F4"/><text x="12" y="17.2" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1E293B">31</text>`,
  },
  "documentapp": {
    viewBox: "0 0 24 24",
    inner: `<path d="M5 2h10l5 5v15H5V2z" fill="#4285F4"/><path d="M15 2v5h5" fill="#93C5FD"/><path d="M8 11h8M8 14.5h8M8 18h5.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round"/>`,
  },
  "mailapp": {
    viewBox: "0 0 24 24",
    inner: `<rect x="2" y="4" width="20" height="16" rx="2.5" fill="#FFF" stroke="#E2E8F0" strokeWidth="1"/><path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="#EA4335" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M3.5 7v11M20.5 7v11" stroke="#4285F4" strokeWidth="2.4" strokeLinecap="round"/>`,
  },
  "cacheservice": {
    viewBox: "0 0 24 24",
    inner: `<rect x="4" y="4" width="16" height="16" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.6"/><path d="M13 6.5L8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5z" fill="#FBBF24"/>`,
  },
  "sheetjs": {
    viewBox: "0 0 24 24",
    inner: `<rect x="3" y="3" width="18" height="18" rx="2.5" fill="#107C41"/><path d="M8 7v10M12 7v10M16 7v10M6 10.5h12M6 14h12" stroke="#A7F3D0" strokeWidth="1.2"/><rect x="7.5" y="8" width="9" height="8" rx="1" fill="#107C41"/><path d="M9.5 10l5 4M14.5 10l-5 4" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round"/>`,
  },
  "chart.js": {
    viewBox: "0 0 24 24",
    inner: `<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#FFF" stroke="#E2E8F0" strokeWidth="1"/><path d="M4 15.5l4.5-4.5 3.5 2.8 4-5.2 4 3.4v4.5l-8 4.6-8-4.6v-1z" fill="#FF6384" opacity="0.9"/><path d="M4 13.5l4.5-5.5 3.5 3.2 4-4 4 2.8" fill="none" stroke="#36A2EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>`,
  },
  "looker studio": {
    viewBox: "0 0 24 24",
    inner: `<circle cx="14.5" cy="12" r="6" fill="none" stroke="#4285F4" strokeWidth="2.8"/><circle cx="7" cy="9" r="2.2" fill="#669DF6"/><circle cx="7" cy="15.5" r="1.5" fill="#AECBFA"/><circle cx="4.5" cy="12.2" r="1.1" fill="#4285F4"/>`,
  },
};

const ALIASES: Record<string, string> = {
  // Aliases for clean normalization
  "js": "javascript",
  "ts": "typescript",
  "react": "react.js",
  "nextjs": "next.js",
  "vue": "vue.js",
  "laravel 12": "laravel",
  "filament v3": "filament",
  "encore.ts": "encore",
  "golang": "go",
  "py": "python",
  "postgres": "postgresql",
  "psql": "postgresql",
  "mongo": "mongodb",
  "nlp": "natural language processing (nlp)",
  "computer vision": "computer vision",
  "ml": "machine learning",
  "dl": "deep learning",
  "mlops": "mlflow",
  "mlops (mlflow autolog)": "mlflow",
  "github actions ci/cd": "github actions",
  "github actions": "github actions",
  "git & github version control": "git",
  "google gemini ai api": "google gemini",
  "openai api": "openai",
  "claude code cli": "claude code",
  "model context protocol (mcp)": "model context protocol",
  "mcp": "model context protocol",
  "n8n (advanced workflows)": "n8n",
  "obsidian pkm": "obsidian",
  "deep research workflows": "deep research",
  "pinecone rag": "pinecone",
  "google workspace api": "google workspace",
  "notion api": "notion",
  "aws cloud (re/start)": "aws",
  "linux/ubuntu server": "linux",
  "ubuntu": "linux",
  "jadx apk decompilation": "jadx",
  "mobsf (mobile security framework)": "mobsf",
  "network protocol reverse engineering": "network reverse engineering",
  "metasploitable 2": "metasploitable",
  "cisco packet tracer": "cisco",
  "rapid application development (rad)": "rad",
  "software qa & testing": "software qa",
  "unit & integration testing": "unit testing",
  "analisis & desain ui/ux": "figma",
  "ui/ux": "figma",

  // Aliases for Data & Operational Management
  "excel": "microsoft excel",
  "sheets": "google sheets",
  "google sheets (advanced formulas & app script)": "google sheets",
  "google apps script": "google apps script",
  "google analytics api": "google analytics",
  "data cleaning & data quality management": "data cleaning",
  "data cleaning": "data cleaning",
  "operational data management": "operational data",
  "operational data": "operational data",
  "kpi monitoring & operational reporting": "kpi monitoring",
  "kpi monitoring": "kpi monitoring",
  "etl (extract transform load)": "etl",
  "etl": "etl",
  "data integration & etl": "etl",
  "data pipelines": "data pipelines",
  "fleet & logistics data analysis": "fleet analytics",
  "fleet data analytics": "fleet analytics",
  "dashboard development (power bi / metabase / filament)": "dashboard development",
  "dashboard development": "dashboard development",
  "report template design (excel / google sheets)": "report template",
  "report template design": "report template",
  "business process mapping": "business process mapping",
  "data governance & procedure writing": "data governance",
  "data governance": "data governance",
  "application needs assessment": "needs assessment",
  "application needs assessment (kajian kebutuhan aplikasi)": "needs assessment",
  "system user training & assistance": "user training",
  "system user training & assistance (pendampingan pengguna)": "user training",
  "data analysis": "data analysis",
  "data visualization": "data visualization",
  "data storytelling": "data storytelling",
  "data storytelling & presentation": "data storytelling",

  // Aliases for QA Testing & Methodologies
  "playwright (end-to-end automated testing)": "playwright",
  "playwright (end-to-end automated testing framework)": "playwright",
  "playwright (automated e2e testing)": "playwright",
  "black-box testing": "black-box testing",
  "functional testing": "functional testing",
  "performance testing": "performance testing",
  "vulnerability testing / security testing": "vulnerability testing",
  "vulnerability testing": "vulnerability testing",
  "user acceptance testing (uat)": "user acceptance testing (uat)",
  "uat": "user acceptance testing (uat)",
  "equivalence partitioning (ep)": "equivalence partitioning",
  "equivalence partitioning": "equivalence partitioning",
  "boundary value analysis (bva)": "boundary value analysis",
  "boundary value analysis": "boundary value analysis",
  "test case design & execution": "test case design",
  "test case design": "test case design",
  "test scenario analysis": "test scenario",
  "test scenario": "test scenario",
  "bug identification & documentation": "bug identification",
  "bug documentation": "bug identification",
  "regression testing": "regression testing",
  "load testing & stress testing": "load testing",
  "load testing": "load testing",
  "automated api testing": "automated api testing",
  "dashboard qa reporting": "dashboard qa",
  "dashboard qa": "dashboard qa",
  "powershell scripting": "powershell",
  "powershell scripting (ps1)": "powershell",
  "powershell": "powershell",
  "software testing (qa)": "software qa",
  "qa": "software qa",
  "quality assurance (qa)": "software qa",
  "owasp top 10": "owasp top 10",
  "owasp": "owasp top 10",
  "problem solving & complex troubleshooting": "problem solving",
  "adaptability & growth mindset": "adaptability",
  "end-to-end project execution": "rad",
  "product & user-centric focus": "figma",
  "team & cross-functional collaboration": "teamwork & collaboration",
  "strategic planning": "analytical thinking",
  "nuclei v3.11.1": "nuclei",
  "nuclei": "nuclei",
  "axe-core": "axe-core",
  "lighthouse cwv": "lighthouse cwv",
  "lighthouse 97": "lighthouse cwv",
  "newman cli": "newman cli",
  "newman": "newman cli",
  "ieee 829": "ieee 829",
  "calendarapp": "calendarapp",
  "documentapp": "documentapp",
  "mailapp": "mailapp",
  "cacheservice": "cacheservice",
  "sheetjs": "sheetjs",
  "chart.js": "chart.js",
  "looker studio": "looker studio",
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
