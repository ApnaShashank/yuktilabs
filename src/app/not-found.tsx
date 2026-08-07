import Link from "next/link";
import { House, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      {/* CSS Styles for the animated face */}
      <style dangerouslySetInnerHTML={{ __html: `
        .my-custom-face-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 180px;
          background: transparent;
          color: #FF4D00; /* Matching theme accent color */
          margin-bottom: 0.5rem;
        }

        .my-custom-face-container .face {
          width: 120px;
          height: 142px;
        }

        .my-custom-face-container .face__eyes,
        .my-custom-face-container .face__eye-lid,
        .my-custom-face-container .face__mouth-left,
        .my-custom-face-container .face__mouth-right,
        .my-custom-face-container .face__nose,
        .my-custom-face-container .face__pupil {
          animation: eyes 1s 0.3s forwards;
        }

        .my-custom-face-container .face__eye-lid,
        .my-custom-face-container .face__pupil {
          animation-duration: 4s;
          animation-delay: 1.3s;
          animation-iteration-count: infinite;
        }

        .my-custom-face-container .face__eye-lid {
          animation-name: eye-lid;
        }
        .my-custom-face-container .face__mouth-left {
          animation-name: mouth-left;
        }
        .my-custom-face-container .face__mouth-right {
          animation-name: mouth-right;
        }
        .my-custom-face-container .face__nose {
          animation-name: nose;
        }
        .my-custom-face-container .face__pupil {
          animation-name: pupil;
        }

        @keyframes eye-lid {
          0%, 40%, 45%, 100% {
            transform: translateY(0);
          }
          42.5% {
            transform: translateY(17.5px);
          }
        }

        @keyframes eyes {
          from {
            transform: translateY(112.5px);
          }
          to {
            transform: translateY(15px);
          }
        }

        @keyframes pupil {
          0%, 37.5%, 40%, 45%, 87.5%, 100% {
            stroke-dashoffset: 0;
            transform: translate(0, 0);
          }
          12.5%, 25%, 62.5%, 75% {
            transform: translate(-35px, 0);
          }
          42.5% {
            stroke-dashoffset: 35;
            transform: translate(0, 17.5px);
          }
        }

        @keyframes mouth-left {
          from, 50% {
            stroke-dashoffset: -102;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes mouth-right {
          from, 50% {
            stroke-dashoffset: 102;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes nose {
          from {
            transform: translate(0, 0);
          }
          to {
            transform: translate(0, 22.5px);
          }
        }
      ` }} />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-lg w-full space-y-6">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/" className="relative flex items-center h-12 w-32 overflow-hidden">
            <img
              src="/full-logo.png"
              alt="YuktiLabs"
              className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
              loading="lazy"
            />
          </Link>
        </div>

        {/* Custom Face Animation */}
        <div className="my-custom-face-container">
          <svg className="face" viewBox="0 0 320 380">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="25"
            >
              <g className="face__eyes" transform="translate(0,112.5)">
                <g transform="translate(15,0)">
                  <polyline className="face__eye-lid" points="37,0 0,120 75,120"></polyline>
                  <polyline
                    className="face__pupil"
                    points="55,120 55,155"
                    strokeDasharray="35 35"
                  ></polyline>
                </g>
                <g transform="translate(230,0)">
                  <polyline className="face__eye-lid" points="37,0 0,120 75,120"></polyline>
                  <polyline
                    className="face__pupil"
                    points="55,120 55,155"
                    strokeDasharray="35 35"
                  ></polyline>
                </g>
              </g>
              <rect
                className="face__nose"
                x="132.5"
                y="112.5"
                width="55"
                height="155"
                rx="4"
                ry="4"
              ></rect>
              <g transform="translate(65,334)" strokeDasharray="102 102">
                <path className="face__mouth-left" d="M 0 30 C 0 30 40 0 95 0"></path>
                <path className="face__mouth-right" d="M 95 0 C 150 0 190 30 190 30"></path>
              </g>
            </g>
          </svg>
        </div>

        {/* Error Code & Details */}
        <div className="space-y-2">
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-neutral-900 uppercase">
            404 ERROR
          </h1>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-neutral-600 uppercase">
            Page Not Found
          </h2>
          <p className="text-sm text-muted leading-relaxed max-w-sm mx-auto">
            The page you are looking for doesn&apos;t exist, was moved, or is temporarily unavailable.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors shadow-glow-sm uppercase tracking-wide"
          >
            <House size={16} />
            <span>Go to Home</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-card border border-border-dark text-neutral-900 font-bold text-sm hover:border-accent/40 transition-colors uppercase tracking-wide"
          >
            <span>Dashboard</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        {/* Help text */}
        <p className="text-xs text-muted">
          Lost? Try{" "}
          <Link href="/dashboard/assessments" className="text-accent hover:underline font-semibold">
            browsing assessments
          </Link>{" "}
          or{" "}
          <Link href="/verify" className="text-accent hover:underline font-semibold">
            verifying a certificate
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
