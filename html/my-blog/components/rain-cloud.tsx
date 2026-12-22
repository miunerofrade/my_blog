import "./rain-cloud.css";

export default function RainCloud({ crying = false }: { crying?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={crying ? "rain-cloud crying" : "rain-cloud"}
      viewBox="0 0 220 156"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="cloud-sun" stroke="var(--accent-color)">
        <path fill="var(--accent-color)" d="M125 51C116 16 164 5 177 31S162 84 135 66Z" />
        <path d="M153 8l1-5m25 15 6-8m2 27 10-2m-6 21 6 3M129 15l-4-6" />
      </g>
      <g className="cloud-moon" stroke="#ebcf91" strokeWidth="1.7">
        <path transform="translate(13 -4)" fill="#ebcf91" d="M156 11c-30 2-42 45-9 57 19 7 36-5 39-20-25 9-44-13-30-37Z" />
        <path d="M187 8q0 10-7 10 7 0 7 9 0-9 7-9-7 0-7-10ZM207 34v8m-4-4h8M119 12v6m-3-3h6" />
      </g>
      <g className="cloud-body">
        <path fill="var(--bg-color)" d="M40 91C21 88 20 60 48 56c0-20 17-30 34-25 13-24 49-20 56 7 17-6 33 3 34 21 26 0 29 31 8 33-40 4-97 0-140-1Z" />
        <path strokeWidth="1.3" opacity=".6" d="M31 74q0-8 9-11m16-16q4-11 16-11M90 30q8-10 21-10m49 63-5 5m13-7-7 7m15-8-8 8m14-7-6 6M45 95q29 1 50 0" />
        <path stroke="var(--accent-color)" strokeWidth="1.8" d="M70 72l-2 3m7-3-2 3m57-3-2 3m7-3-2 3" />
        {crying ? (
          <>
            <path d="M76 59l10 5-11 3m53-8-10 5 11 3M95 79q7-18 15 0Z" />
            <path className="cloud-tears" d="M81 67q-6 10-3 21m6-21q-5 13-2 23m40-23q4 7 1 21m3-21q5 12 1 24" />
          </>
        ) : (
          <path d="M82 62l-.4 5m40-4-.3 5M96 78q6-6 13 0" />
        )}
        <g className="cloud-rain">
          <path d="M57 107l-4 9m31-3-7 15m54-21-6 13" />
          <path d="M72 103l-6 12m39 2-5 11m55-20-8 16" />
          <path d="M92 102l-2 5m31 17-6 12m56-31-4 8" />
        </g>
      </g>
    </svg>
  );
}
