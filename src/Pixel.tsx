const designs = {
  idea: <>
    <path d="M7 1h6v1h2v2h1v6h-1v2h-2v5h-1v2H8v-2H7v-5H5v-2H4V4h1V2h2z" />
    <path fill="#ff9d1a" d="M7 3h6v1h1v5h-1v2h-2v2H9v-2H7V9H6V4h1z" />
    <path fill="#ffed48" d="M7 3h5v1h1v4h-1v2h-2v2H9v-2H7V9H6V5h1z" />
    <path fill="#fff" d="M7 5h2v2H7zM8 4h2v1H8z" />
    <path fill="#8192ca" d="M8 14h4v2H8z" />
    <path fill="#ff9416" d="M0 5h3v2H0zm17 0h3v2h-3zM1 11h1v-1h2v2H3v1H1zm15-1h2v1h1v2h-2v-1h-1z" />
  </>,
  plan: <>
    <path d="M1 5h2V3h4v1h3v1h2V4h2V3h4v2h1v11h-2v1h-3v1H9v-1H6v-1H4v1H1z" />
    <path fill="#67cafa" d="M3 5h4v1h3v1h3V6h2V5h2v10h-3v1H9v-1H6v-1H4v1H3z" />
    <path fill="#3281db" d="M7 6h3v1h2v9H9v-1H7z" />
    <path fill="#deffef" d="M3 6h2v2H3zm2 2h2v2H5zm2 2h3v2H7zm3 2h2v2h-2zm2-2h2v2h-2z" />
    <path d="M13 1h4v1h2v5h-2v2h-1v1h-2V8h-1V7h-2V3h2z" />
    <path fill="#ff5b56" d="M13 3h4v3h-1v1h-2V6h-1z" />
  </>,
  build: <>
    <path d="M7 1h6v1h3v2h3v12h-3v1h-3v2H7v-2H4v-1H1V4h3V2h3z" />
    <path fill="#77dfae" d="M7 3h6v1h3v2h-3v1H7V6H4V4h3z" />
    <path fill="#2ca47b" d="M3 7h2v1h2v1h2v8H7v-2H4v-1H3z" />
    <path fill="#1b7369" d="M17 7h-2v1h-2v1h-2v8h2v-2h3v-1h1z" />
    <path fill="#c4ffe3" d="M7 3h3v1H7v1H5V4h2zm-4 5h1v4H3z" />
  </>,
  tune: <>
    <path d="M1 2h18v16H1z" />
    <path fill="#caa2ff" d="M3 4h14v12H3z" />
    <path fill="#9365da" d="M3 14h14v2H3z" />
    <path d="M5 5h2v10H5zm4 0h2v10H9zm4 0h2v10h-2z" />
    <path fill="#fff" d="M4 7h4v2H4zm4 4h4v2H8zm4-5h4v2h-4z" />
  </>,
  finish: <>
    <path d="M3 1h8v1h6V1h2v10h-2v1h-6v-1H5v6h2v2H1v-2h2z" />
    <path fill="#ff6754" d="M5 3h6v1h6v6h-6V9H5z" />
    <path fill="#ffcd3c" d="M5 3h3v3H5zm3 3h3v3H8zm3-2h3v3h-3zm3 3h3v3h-3z" />
    <path fill="#f4f9ff" d="M5 3h3v3H5zm6 1h3v3h-3z" />
  </>,
  programming: <>
    <path d="M2 2h16v1h1v12h-1v1h-6v1h3v1H5v-1h3v-1H2v-1H1V3h1z" />
    <path fill="#4895fe" d="M2 3h16v12H2z" />
    <path fill="#acedff" d="M2 3h16v1H3v10H2zm7 13h2v1H9z" />
    <path fill="#2c4bab" d="M3 4h14v10H3z" />
    <path fill="#f4ffff" d="M5 6h2v1h1v1h1v2H8v1H7v1H5v-1h1v-1h1V8H6V7H5zM10 11h5v1h-5z" />
  </>,
  systems: <>
    <path d="M2 5h1V4h14v1h1v12h-1v1H3v-1H2z" />
    <path fill="#b695ff" d="M3 5h14v12H3z" />
    <path fill="#efdaff" d="M3 5h14v1H4v9H3z" />
    <path fill="#7444c5" d="M3 15h14v2H3zM16 6h1v9h-1z" />
    <path d="M5 2h2v5H5zm4 0h2v5H9zm4 0h2v5h-2zM4 8h12v6H4z" />
    <path fill="#c6a2ff" d="M5 9h10v4H5z" />
    <path d="M6 10h1v2H6zm3 0h2v2H9zm4 0h1v2h-1z" />
  </>,
  games: <>
    <path d="M4 4h4v1h4V4h4v1h1v2h1v2h1v3h1v4h-1v1h-4v-1h-1v-1h-1v-1H7v1H6v1H5v1H1v-1H0v-4h1V9h1V7h1V5h1z" />
    <path fill="#ff695d" d="M4 6h12v1h1v2h1v3h1v4h-4v-1h-1v-1h-1v-1H7v1H6v1H5v1H1v-4h1V9h1V7h1z" />
    <path fill="#b93044" d="M2 14h3v-1h1v-1h8v1h1v1h3v2h-3v-1h-1v-1h-1v-1H7v1H6v1H5v1H2z" />
    <path fill="#ffbd97" d="M4 5h4v1H4zm8 0h4v1h-4zM3 7h1v2H3zM2 9h1v3H2z" />
    <path d="M5 7h2v2h2v2H7v2H5v-2H3V9h2zm9 0h2v2h-2zm-2 3h2v2h-2z" />
    <path fill="#fff790" d="M14 7h1v1h-1zm-2 3h1v1h-1z" />
  </>,
  decompilation: <>
    <path d="M5 1h6v1h2v1h1v2h1v6h-1v1h1v1h1v1h1v1h1v1h1v2h-1v1h-3v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z" />
    <path fill="#ffac36" d="M5 2h6v1h2v2h1v6h-1v1h-1v1h-2v1H5v-1H3v-2H2V5h1V3h2z" />
    <path d="M5 3h6v1h1v1h1v6h-1v1h-1v1H5v-1H4v-1H3V5h1V4h1z" />
    <path fill="#9feaff" d="M5 4h6v1h1v6h-1v1H5v-1H4V5h1z" />
    <path fill="#fff" d="M6 5h2v1H7v1H6v1H5V6h1z" />
    <path fill="#b86839" d="M13 13h1v1h1v1h1v1h1v1h1v1h-2v-1h-1v-1h-1v-1h-1z" />
  </>,
  math: <>
    <path d="M4 1h12v1h1v16h-1v1H4v-1H3V2h1z" />
    <path fill="#ffae40" d="M4 2h12v16H4z" />
    <path fill="#ffdc70" d="M4 2h12v1H5v14H4z" />
    <path d="M5 3h10v5H5z" />
    <path fill="#d7f5ec" d="M6 4h8v3H6z" />
    <path fill="#c87127" d="M4 17h12v1H4zM15 3h1v14h-1z" />
    <path d="M6 9h2v2H6zm3 0h2v2H9zm3 0h2v2h-2zm-6 3h2v2H6zm3 0h2v2H9zm3 0h2v4h-2zm-6 3h5v1H6zM12 5h1v2h-1z" />
  </>,
  hardware: <>
    <path d="M5 1h2v2h2V1h2v2h2V1h2v2h2v2h2v2h-2v2h2v2h-2v2h2v2h-2v2h-2v2h-2v-2h-2v2H9v-2H7v2H5v-2H3v-2H1v-2h2v-2H1V9h2V7H1V5h2V3h2z" />
    <path fill="#49c789" d="M4 4h12v12H4z" />
    <path fill="#a1ffb5" d="M4 4h12v1H5v10H4z" />
    <path fill="#218474" d="M15 5h1v11H5v-1h10z" />
    <path d="M6 6h8v8H6z" />
    <path fill="#39475b" d="M7 7h6v6H7z" />
    <path fill="#d4fbf6" d="M8 8h2v1H9v1H8z" />
  </>,
  cuda: <>
    <path d="M0 3h3v2h16v10h-4v2H6v-2H3v3H1V5H0z" />
    <path fill="#93dc46" d="M3 6h15v8H3z" />
    <path fill="#458f4c" d="M3 12h15v2H3z" />
    <path fill="#ffca53" d="M7 15h2v1H7zm3 0h1v1h-1zm2 0h2v1h-2z" />
    <path d="M6 7h4v1h1v4h-1v1H6v-1H5V8h1zM13 8h4v1h-4zm0 3h4v1h-4z" />
    <path fill="#b2edff" d="M7 8h1v1h1v1h1v1H9v1H8v-1H7v-1H6V9h1z" />
  </>,
  inference: <>
    <path d="M2 2h16v2h2v10h-2v2H8v1H6v2H3v-3H2v-2H0V4h2z" />
    <path fill="#55def5" d="M3 4h14v1h1v8h-2v1H7v1H5v-1H3v-1H2V5h1z" />
    <path fill="#1289bc" d="M2 11h16v2h-2v1H7v1H5v-1H3v-1H2z" />
    <path fill="#e8ffff" d="M3 5h10v1H4v2H3z" />
    <path d="M5 8h2v2H5zm4 0h2v2H9zm4 0h2v2h-2z" />
  </>,
  pretraining: <>
    <path d="M1 2h6v1h3v1h1V3h3V2h5v15h-6v1H7v-1H1z" />
    <path fill="#b17bec" d="M2 5h7v11H7v-1H2zm9 0h7v10h-5v1h-2z" />
    <path fill="#f8e9ff" d="M3 3h4v1h2v10H7v-1H3zm8 1h3V3h3v10h-4v1h-2z" />
    <path fill="#8462dc" d="M4 6h4v1H4zm0 3h3v1H4zm8-3h4v1h-4zm0 3h4v1h-4z" />
    <path fill="#ff8d5e" d="M13 10h3v7h-1v-1h-1v1h-1z" />
  </>,
  posttraining: <>
    <path d="M4 2h12v2h3v10h-3v2h-2v2H6v-2H4v-2H1V4h3z" />
    <path fill="#ff78ac" d="M5 4h10v2h2v7h-2v1h-2v2H7v-2H5v-1H3V6h2z" />
    <path fill="#ce3671" d="M3 10h2v2h2v1h6v-1h2v-2h2v3h-2v1h-2v2H7v-2H5v-1H3z" />
    <path fill="#fff8dc" d="M5 8h2v1h1v1h1V9h1V8h1V7h1V6h2v2h-1v1h-1v1h-1v1h-1v1H8v-1H7v-1H5z" />
  </>,
  video: <>
    <path d="M1 5h3V2h6v2h1V2h6v5h-2v2h2V8h3v10h-3v-1h-2v2H1z" />
    <path fill="#ff8768" d="M5 3h4v4H5zm7 0h4v4h-4zM3 9h10v8H3zm12 3h2v-2h1v6h-1v-2h-2z" />
    <path fill="#fff3c8" d="M6 10h1v1h2v1h2v2H9v1H7v1H6z" />
  </>,
  star: <>
    <path d="M8 1h4v3h1v2h2v1h4v4h-3v1h-2v1h-1v2h-1v3H8v-3H7v-2H6v-1H4v-1H1V7h4V6h2V4h1z" />
    <path fill="#ffc126" d="M9 2h2v3h1v2h2v1h4v2h-3v1h-2v1h-1v2h-1v3H9v-3H8v-2H7v-1H5v-1H2V8h4V7h2V5h1z" />
    <path fill="#fff8a0" d="M9 3h1v7H4V9h3V8h1V7h1z" />
  </>,
}

export function Pixel({ type, size = 24 }: { type: keyof typeof designs, size?: number }) {
  return <svg aria-hidden="true" className="pixel" width={size} height={size} viewBox="0 0 20 20" fill="#181927" shapeRendering="crispEdges">
    {designs[type]}
  </svg>
}
