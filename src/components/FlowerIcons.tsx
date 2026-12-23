export type PlotKind = 'peach' | 'verbena' | 'rhodo' | 'plum' | 'golden' | 'mist';

export function PlotIllustration({ kind }: { kind: PlotKind }) {
  if (kind === 'peach') {
    // Hoa đào rừng Sa Pa
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <g transform="translate(32 32)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-14"
              rx="8.5"
              ry="12"
              fill="#e0748a"
              transform={`rotate(${deg})`}
            />
          ))}
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={`in-${deg}`}
              cx="0"
              cy="-11"
              rx="4.5"
              ry="7"
              fill="#f3a8b8"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#d9942a" />
          <circle cx="-2.5" cy="-2" r="1.4" fill="#fff4d1" />
          <circle cx="2.5" cy="-1.5" r="1.4" fill="#fff4d1" />
          <circle cx="0" cy="2.5" r="1.4" fill="#fff4d1" />
        </g>
      </svg>
    );
  }

  if (kind === 'verbena') {
    // Hoa tím mã tiên thảo
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <path d="M32 54V28" stroke="#36664c" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 45C24 44 19 38 19 38C25 36 30 39 32 42Z" fill="#4b8362" />
        <path d="M32 45C40 44 45 38 45 38C39 36 34 39 32 42Z" fill="#4b8362" />
        <g fill="#7353ad">
          <circle cx="32" cy="14" r="6.5" />
          <circle cx="23" cy="20" r="6.5" />
          <circle cx="41" cy="20" r="6.5" />
          <circle cx="26" cy="28" r="6.5" />
          <circle cx="38" cy="28" r="6.5" />
          <circle cx="32" cy="22" r="6.5" fill="#9a7ed1" />
        </g>
        <g fill="#f3ecff">
          <circle cx="32" cy="14" r="1.6" />
          <circle cx="23" cy="20" r="1.6" />
          <circle cx="41" cy="20" r="1.6" />
          <circle cx="32" cy="22" r="1.8" />
        </g>
      </svg>
    );
  }

  if (kind === 'rhodo') {
    // Hoa đỗ quyên đỏ Hoàng Liên Sơn
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <g transform="translate(32 32)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M0 0 C-9 -10 -10 -22 0 -24 C10 -22 9 -10 0 0Z"
              fill="#b83447"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="7" fill="#5e1925" />
          <circle cx="-2.5" cy="-2" r="1.6" fill="#ffd97a" />
          <circle cx="2.5" cy="-2" r="1.6" fill="#ffd97a" />
          <circle cx="0" cy="3" r="1.6" fill="#ffd97a" />
        </g>
      </svg>
    );
  }

  if (kind === 'plum') {
    // Hoa mận trắng Sa Pa
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <g transform="translate(32 32)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <circle
              key={deg}
              cx="0"
              cy="-13"
              r="9.5"
              fill="#ffffff"
              stroke="#cad6d0"
              strokeWidth="1.5"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill="#e5b84b" />
          <circle cx="0" cy="0" r="2.2" fill="#b47a1b" />
        </g>
      </svg>
    );
  }

  if (kind === 'golden') {
    // Bông hoa vàng quý (Điểm thưởng +50)
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
        <g transform="translate(32 32)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-15"
              rx="6.5"
              ry="11"
              fill="#f2b824"
              stroke="#c4870b"
              strokeWidth="1.2"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="8.5" fill="#fff3c4" stroke="#c4870b" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4" fill="#d97706" />
        </g>
      </svg>
    );
  }

  // Đám mây sương lạnh (Cần tránh!)
  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14" aria-hidden="true">
      <path
        d="M16 42h31a9 9 0 0 0 1.4-17.9A13 13 0 0 0 23.4 21a10 10 0 0 0-7.4 21Z"
        fill="#667b84"
      />
      <path
        d="M22 46l-3 7M32 46l-3 7M42 46l-3 7"
        stroke="#465861"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 29l4 4m0-4l-4 4M37 29l4 4m0-4l-4 4"
        stroke="#eef3f4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
