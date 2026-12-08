// An illustrated, animated scene: a cube-headed coder dozes on a bean bag,
// jolts awake, types, then nods off again. The animation timing (10s loop)
// lives in src/index.css under the "coder-" class names.
function CoderScene({ className = "" }) {
  return (
    <svg
      viewBox="0 0 520 420"
      className={className}
      role="img"
      aria-label="Illustration of a cube-headed coder dozing on a bean bag, waking up, typing and dozing off again"
    >
      {/* Floor shadow */}
      <ellipse cx="270" cy="392" rx="240" ry="14" fill="#000" opacity="0.08" />

      {/* Sticky note on the wall */}
      <g transform="rotate(-8 182 78)">
        <rect x="150" y="46" width="64" height="60" rx="3" fill="#f6d65d" />
        <rect x="170" y="42" width="24" height="9" rx="2" fill="#e8c24a" opacity="0.8" />
        <text x="158" y="72" fontSize="10" fontWeight="600" fill="#5b4a14">
          Learning...
        </text>
        <text x="158" y="90" fontSize="11" fontWeight="700" fill="#5b4a14">
          zzz
        </text>
      </g>

      {/* Plant */}
      <g>
        <g stroke="#3f7a3a" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M70 330 C68 270 55 230 40 190" />
          <path d="M72 330 C76 260 95 220 110 175" />
          <path d="M74 330 C80 280 70 240 78 200" />
        </g>
        <ellipse cx="38" cy="186" rx="22" ry="30" transform="rotate(-25 38 186)" fill="#5fa04a" />
        <ellipse cx="112" cy="170" rx="22" ry="30" transform="rotate(25 112 170)" fill="#4f9140" />
        <ellipse cx="78" cy="192" rx="20" ry="28" fill="#6db35a" />
        <ellipse cx="30" cy="240" rx="18" ry="26" transform="rotate(-35 30 240)" fill="#4c8c3d" />
        <ellipse cx="100" cy="236" rx="18" ry="26" transform="rotate(30 100 236)" fill="#5fa04a" />
        <path d="M42 322 H106 L98 390 H50 Z" fill="#efe8da" />
        <rect x="38" y="316" width="72" height="12" rx="6" fill="#e2d9c6" />
      </g>

      {/* Mushroom lamp */}
      <g>
        <rect x="152" y="352" width="14" height="38" rx="6" fill="#e6dec9" />
        <path d="M128 356 C128 318 190 318 190 356 Z" fill="#f7f1e4" />
        <path d="M128 356 H190" stroke="#e1d8c3" strokeWidth="4" />
      </g>

      {/* Bean bag */}
      <g>
        <path
          d="M165 390 C130 330 175 268 262 262 C352 256 432 306 418 390 Z"
          fill="#8ea6d6"
        />
        <ellipse cx="300" cy="298" rx="72" ry="24" fill="#fff" opacity="0.14" />
        <path
          d="M200 350 C240 330 300 326 370 346"
          fill="none"
          stroke="#7a92c6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Books */}
      <g>
        <rect x="196" y="372" width="78" height="18" rx="3" fill="#d98a6b" />
        <rect x="200" y="356" width="72" height="16" rx="3" fill="#6f8fb8" />
        <rect x="194" y="341" width="76" height="15" rx="3" fill="#c9b27c" />
      </g>

      {/* The coder (everything inside jolts when he wakes up) */}
      <g className="coder-all">
        {/* Far leg */}
        <g fill="none" strokeLinecap="round" stroke="#c7b898">
          <path d="M290 336 L385 350" strokeWidth="32" />
          <path d="M385 350 L400 384" strokeWidth="28" />
        </g>
        <rect x="388" y="374" width="44" height="20" rx="8" fill="#d8b13a" />

        {/* Torso (breathing) */}
        <g className="coder-breathe" style={{ transformOrigin: "278px 350px" }}>
          <rect
            x="238"
            y="242"
            width="80"
            height="108"
            rx="30"
            transform="rotate(-14 278 296)"
            fill="#6f86b3"
          />
          <path
            d="M262 300 Q280 312 300 304"
            transform="rotate(-14 278 296)"
            fill="none"
            stroke="#5f76a3"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Near leg */}
        <g fill="none" strokeLinecap="round" stroke="#d9ccb0">
          <path d="M282 332 L372 342" strokeWidth="34" />
          <path d="M372 342 L384 380" strokeWidth="30" />
        </g>
        <rect x="368" y="372" width="46" height="22" rx="8" fill="#e9c445" />

        {/* Laptop */}
        <path d="M326 330 L412 340 L406 350 L322 340 Z" fill="#9da1a7" />
        <g transform="rotate(10 380 288)">
          <rect x="350" y="262" width="60" height="52" rx="6" fill="#b9bcc1" />
          <circle cx="380" cy="288" r="5" fill="#d3d5d9" />
        </g>

        {/* Arms */}
        <path
          d="M270 268 L300 310 L340 326"
          fill="none"
          stroke="#5f76a3"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M262 270 L292 314 L330 330"
          fill="none"
          stroke="#6f86b3"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hands: resting while asleep, tapping while typing */}
        <g className="coder-rest">
          <rect x="326" y="324" width="16" height="14" rx="5" fill="#f3cd4f" />
        </g>
        <g className="coder-typing">
          <rect className="coder-tap" x="320" y="324" width="16" height="14" rx="5" fill="#f3cd4f" />
          <rect
            className="coder-tap coder-tap-b"
            x="338"
            y="330"
            width="16"
            height="14"
            rx="5"
            fill="#e6bb3d"
          />
        </g>

        {/* Head: nods from the neck */}
        <g className="coder-head" style={{ transformOrigin: "262px 246px" }}>
          <g transform="translate(230 188)">
            <path d="M0 0 L8 -10 H72 L64 0 Z" fill="#f8e08a" />
            <path d="M64 0 L72 -10 V48 L64 58 Z" fill="#d8a82d" />
            <rect x="0" y="0" width="64" height="58" rx="6" fill="#f3cd4f" />

            {/* Eyes closed (asleep) */}
            <g
              className="coder-eyes-closed"
              fill="none"
              stroke="#4a3a12"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M13 30 Q19 35 25 30" />
              <path d="M39 30 Q45 35 51 30" />
            </g>

            {/* Eyes open (awake) */}
            <g className="coder-eyes-open">
              <circle cx="19" cy="29" r="4.5" fill="#3b2f10" />
              <circle cx="45" cy="29" r="4.5" fill="#3b2f10" />
              <circle cx="20.5" cy="27.5" r="1.4" fill="#fff" />
              <circle cx="46.5" cy="27.5" r="1.4" fill="#fff" />
            </g>

            <path
              d="M28 44 Q32 46 36 44"
              fill="none"
              stroke="#4a3a12"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Headphones */}
            <path
              d="M-2 24 C-4 -18 68 -18 66 24"
              fill="none"
              stroke="#5b78c4"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="-9" y="16" width="12" height="26" rx="6" fill="#6f8fd6" />
            <rect x="63" y="16" width="12" height="26" rx="6" fill="#6f8fd6" />
          </g>
        </g>

        {/* Alert burst when he wakes up */}
        <g
          className="coder-burst"
          style={{ transformOrigin: "262px 156px" }}
          stroke="#ff7a59"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M236 176 L222 166" />
          <path d="M262 160 V142" />
          <path d="M288 176 L302 166" />
        </g>
      </g>

      {/* Floating z's while he sleeps */}
      <g className="coder-zs" fill="#a99b82" fontWeight="700">
        <text className="coder-z" x="312" y="172" fontSize="20">
          z
        </text>
        <text className="coder-z coder-z-b" x="312" y="172" fontSize="16">
          z
        </text>
        <text className="coder-z coder-z-c" x="312" y="172" fontSize="13">
          z
        </text>
      </g>
    </svg>
  );
}

export default CoderScene;
