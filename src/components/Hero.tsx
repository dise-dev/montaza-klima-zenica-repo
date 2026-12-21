import { Zap, Star, Wind, ChevronDown } from 'lucide-react';

type HeroProps = {
  onNavigateContact: () => void;
};

const HERO_METRICS = [
  { icon: Zap, value: '48h', label: 'Brza montaža' },
  { icon: Star, value: '5★', label: 'Garancija kvaliteta' },
  { icon: Wind, value: '8', label: 'Brendova u ponudi' },
];

export default function Hero({ onNavigateContact }: HeroProps) {
  return (
    <section
      id="home"
      className="section-anchor relative min-h-[92svh] flex flex-col justify-between overflow-hidden bg-[#061826]"
    >
      {/* Base deep navy-to-teal atmospheric gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 58% at 50% 24%, rgba(15, 118, 128, 0.42) 0%, rgba(11, 56, 84, 0.58) 42%, rgba(6, 24, 38, 0.98) 100%), linear-gradient(180deg, #071e30 0%, #082336 48%, #071b2b 82%, #092c3e 100%)',
        }}
        aria-hidden="true"
      />

      {/* Soft flowing dark-blue & turquoise wave ribbons */}
      <svg
        className="absolute inset-x-0 top-0 w-full h-[64%] sm:h-[72%] pointer-events-none select-none opacity-80"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroWave1" x1="0" y1="160" x2="1440" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#028090" stopOpacity="0" />
            <stop offset="28%" stopColor="#0ea5a0" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#38d9c0" stopOpacity="0.24" />
            <stop offset="82%" stopColor="#0d5f78" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#061826" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWave2" x1="1440" y1="220" x2="0" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#061826" stopOpacity="0" />
            <stop offset="25%" stopColor="#148f9c" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#26c9b4" stopOpacity="0.16" />
            <stop offset="85%" stopColor="#10375c" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#061826" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWaveStroke" x1="0" y1="280" x2="1440" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4dd9c5" stopOpacity="0" />
            <stop offset="35%" stopColor="#4dd9c5" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#72efe0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4dd9c5" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-80 285C160 190 365 370 670 300C975 230 1160 135 1520 245V430C1210 345 960 400 660 455C360 510 140 390 -80 435V285Z"
          fill="url(#heroWave1)"
        />
        <path
          d="M-60 395C210 320 445 205 760 275C1075 345 1235 420 1500 325V510C1220 570 1005 465 715 415C425 365 210 495 -60 535V395Z"
          fill="url(#heroWave2)"
        />
        <path
          d="M-40 345C240 240 465 395 760 310C1055 225 1225 190 1480 295"
          stroke="url(#heroWaveStroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-40 420C275 350 510 250 815 335C1120 420 1275 430 1480 365"
          stroke="url(#heroWaveStroke)"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Subtle existing circular logo mark (symbol only — no overlapping text watermark) */}
      <div
        className="absolute inset-x-0 top-[56px] sm:top-[58px] md:top-[64px] flex justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="relative w-[225px] h-[225px] sm:w-[245px] sm:h-[245px] lg:w-[260px] lg:h-[260px] flex items-center justify-center">
          {/* Soft ambient turquoise aura behind the logo emblem */}
          <div className="absolute inset-[10%] rounded-full bg-[#1cc9b4]/25 blur-3xl animate-hero-aura" />

          <svg
            viewBox="-24 416 306 306"
            className="relative w-full h-full animate-hero-emblem opacity-[0.68] sm:opacity-[0.5] lg:opacity-[0.44] will-change-transform"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="heroRingGrad" x1="16" y1="440" x2="245" y2="695" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9cf3eb" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#5cc9d1" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#26879c" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="heroRingStroke" x1="16" y1="440" x2="245" y2="695" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c7fff8" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#6be6d9" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#35a9bc" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="heroLGrad" x1="80" y1="490" x2="170" y2="635" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c2ffea" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#5be6be" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#18b896" stopOpacity="0.82" />
              </linearGradient>
              <filter id="heroLogoGlow" x="-22%" y="-22%" width="144%" height="144%">
                <feGaussianBlur stdDeviation="5.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Existing 3-segment circular ring from logo-montaza-klima-zenica.svg */}
            <g filter="url(#heroLogoGlow)">
              <path
                d="M149.958 457.707C149.958 465.951 145.581 473.165 139.02 477.153C143.983 477.759 148.956 478.808 153.91 480.321C201.614 494.833 228.624 545.459 214.094 593.229C212.855 597.276 211.286 601.162 209.546 604.924C209.376 605.265 209.197 605.614 209.027 605.954C208.63 606.825 208.232 607.694 207.94 608.668C204.943 618.519 210.482 628.994 220.39 632.009C228.256 634.401 236.387 631.32 240.943 625.042L243.874 618.868C245.992 614.095 248.025 609.169 249.584 604.026C270.061 536.732 231.924 465.345 164.687 444.888C157.049 442.562 149.372 441.011 141.724 440.18C146.753 444.358 149.958 450.664 149.958 457.707Z"
                fill="url(#heroRingGrad)"
                stroke="url(#heroRingStroke)"
                strokeWidth="2.2"
              />
              <path
                d="M117.673 439.83C66.896 443.876 21.205 478.127 5.49298 529.765C-3.82902 560.424 -0.898017 591.877 11.354 619.02C12.252 611.693 16.705 604.943 23.824 601.416C30.432 598.136 37.853 598.354 43.998 601.379C36.227 582.698 34.592 561.351 40.926 540.542C52.403 502.812 86.456 478.165 123.743 476.558C123.941 476.558 124.14 476.549 124.338 476.54C131.532 475.698 137.923 470.763 140.164 463.389C143.189 453.472 137.573 443.044 127.713 440.047C126.749 439.754 125.747 439.584 124.801 439.423C122.4 439.489 120.046 439.631 117.673 439.83Z"
                fill="url(#heroRingGrad)"
                stroke="url(#heroRingStroke)"
                strokeWidth="2.2"
              />
              <path
                d="M18.237 620.769C16.932 625.07 17.301 629.476 18.907 633.333C20.051 635.205 21.138 637.048 22.368 638.873C38.193 661.988 61.601 680.149 90.445 688.923C144.891 705.476 201.964 683.6 232.614 639.006C225.534 642.22 216.986 641.718 210.142 636.935C204.395 632.917 201.066 626.734 200.499 620.249C178.462 650.426 138.964 664.966 101.223 653.489C80.671 647.231 63.994 634.298 52.781 617.743C52.138 616.817 51.533 615.777 50.9 614.794C48.631 611.854 45.445 609.499 41.578 608.318C39.775 607.77 37.952 607.51 36.157 607.51C28.135 607.51 20.685 612.719 18.237 620.769Z"
                fill="url(#heroRingGrad)"
                stroke="url(#heroRingStroke)"
                strokeWidth="2.2"
              />

              {/* Existing 3-strand stylized "L" mark from logo-montaza-klima-zenica.svg */}
              <path
                d="M82.397 603.604L85.747 604.086C87.537 606.331 90.226 607.665 92.79 608.917L93.001 609.019C95.074 610.013 96.876 610.587 98.071 610.92C96.777 611 94.617 611.013 92.101 610.39C94.309 610.962 96.531 611.222 98.09 611.286H171.622C171.622 606.987 168.136 603.502 163.838 603.502H90.975C88.497 603.327 85.317 602.872 83.526 601.708C82.855 601.271 82.414 601.099 82.136 601.099C81.08 601.098 82.397 603.604 82.397 603.604Z"
                fill="url(#heroLGrad)"
              />
              <path
                d="M89.477 615.284L92.589 615.732C95.31 619.681 99.463 621.855 99.799 622.027C101.099 622.683 103.416 622.798 104.237 623.03H171.622V623.029C171.622 618.73 168.136 615.243 163.835 615.243H99.109C96.557 615.127 92.666 614.727 90.607 613.387C89.935 612.951 89.495 612.779 89.217 612.779C88.161 612.778 89.477 615.284 89.477 615.284Z"
                fill="url(#heroLGrad)"
              />
              <path
                d="M96.558 626.965L99.726 627.42C101.781 630.772 104.443 632.723 104.443 632.723C105.85 633.753 107.174 634.383 108.128 634.771H171.622V634.77C171.622 630.472 168.136 626.987 163.838 626.987H108.661V626.965C108.661 626.965 100.915 627.166 97.688 625.068C97.017 624.632 96.576 624.459 96.298 624.459C95.242 624.459 96.558 626.965 96.558 626.965Z"
                fill="url(#heroLGrad)"
              />
              <path
                d="M121.092 491.399C116.772 491.399 113.255 494.873 113.202 499.193C113.178 501.394 113.113 507.32 112.18 514.611C110.939 524.31 108.168 531.81 106.356 536.643C101.438 549.723 95.096 559.325 93.703 561.401C90.215 566.594 87.114 572.04 83.507 577.15C82.242 578.939 80.466 581.396 79.228 585.159C78.512 587.335 77.341 590.897 78.044 595.263C79.471 604.12 87.357 608.508 87.785 608.735C88.202 608.959 88.617 609.16 89.028 609.342C89.132 609.388 89.24 609.435 89.347 609.479C90.207 609.837 91.117 610.131 92.031 610.371L92.101 610.39C94.309 610.962 96.531 611.222 98.09 611.286C98.676 611.31 99.165 611.307 99.529 611.286C98.333 610.955 95.162 610.035 93.001 609.019L92.79 608.917C90.007 607.558 87.062 606.117 85.298 603.502C85.076 603.173 84.87 602.823 84.688 602.454C84.228 601.524 83.546 599.724 83.87 596.082C84.558 588.381 88.841 582.687 89.515 581.792C97.561 571.058 105.826 556.731 108.904 550.841C116.209 536.845 118.447 524.053 119.554 517.435C121.071 508.349 121.308 500.287 121.19 494.584L121.231 491.399H121.092Z"
                fill="url(#heroLGrad)"
              />
              <path
                d="M132.571 491.399C128.372 491.399 124.969 494.802 124.969 499.001L124.993 501.846C124.846 506.301 124.453 511.128 123.696 516.25C121.779 529.209 118.161 539.819 114.912 547.475C112.813 552.419 109.831 559.341 104.352 567.409C99.8419 574.046 96.4719 577.292 91.9719 585.25C88.8889 590.699 86.9899 593.411 86.1449 597.539C85.7449 599.507 84.7849 604.504 86.6909 610.374C87.5569 613.037 89.6139 619.37 95.7019 622.118C96.6629 622.551 97.7269 622.813 98.7829 622.963L99.2989 623.03H104.238C103.416 622.798 101.098 622.683 99.7979 622.027C99.4479 621.848 94.9589 619.506 92.2579 615.243C91.7529 614.444 91.3089 613.58 90.9689 612.649C88.8539 606.879 91.6429 601.296 94.7929 594.99C97.1729 590.229 98.9239 588.408 103.35 582.337C105.133 579.894 111.992 570.484 117.004 561.401C122.025 552.303 124.549 544.696 126.108 539.918C127.629 535.257 131.194 523.476 132.48 507.694C133.017 501.092 133.017 495.503 132.889 491.399H132.571Z"
                fill="url(#heroLGrad)"
              />
              <path
                d="M137.476 499.186C137.462 499.871 137.44 500.554 137.411 501.231C137.21 505.899 136.742 517.687 132.708 532.84C130.972 539.351 127.488 550.624 120.691 563.631C114.017 576.406 106.356 586.025 106.356 586.025C102.579 591.084 100.561 594.632 96.523 601.726C95.571 603.397 94.491 605.352 93.657 608.144C93.01 610.302 91.732 614.757 92.836 620.161C93.245 622.153 94.876 630.121 101.711 633.405C103.614 634.32 105.452 634.643 106.896 634.739L107.928 634.771H108.129C107.174 634.383 105.85 633.753 104.443 632.723C104.443 632.723 101.548 630.605 99.464 626.987C99.141 626.431 98.842 625.838 98.572 625.212C97.705 623.196 96.114 617.709 104.168 602.82C109.056 593.787 111.8 591.817 118.506 581.792C120.972 578.107 125.921 570.653 130.522 561.037C137.307 546.859 140.044 534.859 141.718 527.31C144.778 513.529 145.216 503.597 145.315 500.868C145.454 496.98 145.486 493.794 145.4 491.399C141.077 491.399 137.57 494.864 137.476 499.186Z"
                fill="url(#heroLGrad)"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Directional dark gradient overlay for crisp text legibility on mobile & desktop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(6, 22, 36, 0.36) 0%, rgba(6, 22, 36, 0.14) 24%, rgba(6, 22, 36, 0.62) 48%, rgba(6, 22, 36, 0.84) 76%, rgba(8, 33, 49, 0.92) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 48% at 50% 62%, rgba(5, 19, 32, 0.56) 0%, rgba(5, 19, 32, 0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Hero content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-6 flex-1 flex flex-col items-center justify-start text-center pt-[276px] sm:pt-[298px] md:pt-[304px] lg:pt-[318px] pb-4 sm:pb-6">
        {/* Compact pill badge */}
        <div
          className="inline-flex items-center justify-center rounded-full border border-[#8ce8dc]/25 bg-[#123247]/65 backdrop-blur-md px-4 py-1.5 mb-5 sm:mb-6 shadow-[0_4px_24px_rgba(0,0,0,0.28)] animate-hero-item"
          style={{ animationDelay: '120ms' }}
        >
          <span className="text-[11px] sm:text-xs font-medium tracking-[0.13em] uppercase text-slate-100/95">
            OVLAŠTENI SERVIS
            <span className="mx-2 text-[#22d3b0]" aria-hidden="true">
              •
            </span>
            ZENICA I OKOLINA
          </span>
        </div>

        {/* Main H1 headline */}
        <h1
          className="text-[2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] mb-4 sm:mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] animate-hero-item"
          style={{ animationDelay: '200ms' }}
        >
          <span className="block text-white">KOMPLETNA USLUGA</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#14cfa6] via-[#26deb6] to-[#56ecd0]">
            KLIMATIZACIJE
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-[15px] sm:text-lg md:text-xl text-slate-200/90 font-normal max-w-[34ch] mx-auto mb-7 sm:mb-9 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] animate-hero-item"
          style={{ animationDelay: '280ms' }}
        >
          Pouzdana klima i profesionalna montaža. Bez čekanja. Bez skrivenih troškova.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none mb-7 sm:mb-11 animate-hero-item"
          style={{ animationDelay: '360ms' }}
        >
          <button
            type="button"
            onClick={onNavigateContact}
            className="w-full sm:w-auto sm:min-w-[215px] bg-brand-teal-light hover:bg-brand-teal active:bg-[#026d7a] active:scale-[0.98] text-white font-semibold px-7 py-3.5 sm:py-4 rounded-xl text-[15px] sm:text-base tracking-wide transition-all duration-200 shadow-2xl hover:shadow-brand-teal-light/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-pale focus-visible:ring-offset-2 focus-visible:ring-offset-[#071c2c]"
          >
            Rezervišite termin
          </button>

          <a
            href="#ponuda"
            className="w-full sm:w-auto sm:min-w-[215px] inline-flex items-center justify-center border border-white/25 hover:border-white/45 active:border-white/55 bg-[#152b40]/65 hover:bg-[#1c3852]/75 active:bg-[#122538]/85 backdrop-blur-md text-white/95 font-medium px-7 py-3.5 sm:py-4 rounded-xl text-[15px] sm:text-base tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071c2c]"
          >
            Pogledajte ponudu
          </a>
        </div>

        {/* Bottom 3 frosted-glass metric cards */}
        <div
          className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full max-w-md sm:max-w-xl mx-auto animate-hero-item"
          style={{ animationDelay: '440ms' }}
        >
          {HERO_METRICS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-1 sm:gap-1.5 rounded-2xl bg-[#10293d]/55 backdrop-blur-md border border-white/15 px-2 py-3.5 sm:px-4 sm:py-4 shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-colors duration-200 hover:border-[#4dd9c5]/35 hover:bg-[#14334b]/60"
            >
              <Icon size={20} strokeWidth={1.8} className="text-[#20d4b0] mb-0.5" aria-hidden="true" />
              <span className="text-white font-bold text-lg sm:text-2xl leading-none tracking-tight">
                {value}
              </span>
              <span className="text-slate-200/80 text-[11px] sm:text-xs leading-snug text-center mt-0.5">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle scroll-down chevron */}
      <div className="relative z-10 flex justify-center pb-3 sm:pb-5 pt-1">
        <a
          href="#ponuda"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-300/65 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56ecd0]"
          aria-label="Idi na ponudu klima uređaja"
        >
          <ChevronDown size={26} strokeWidth={1.75} />
        </a>
      </div>
    </section>
  );
}
