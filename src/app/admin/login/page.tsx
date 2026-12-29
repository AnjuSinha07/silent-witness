
"use client";

import { FormEvent, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import Image from "next/image";
import {
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Fingerprint,
  Shield,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
      );

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Unable to establish a secure connection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="sw-login min-h-screen flex items-center justify-center px-5 py-12">
      {/* Atmospheric background */}
      <div className="sw-glow sw-glow-one" />
      <div className="sw-glow sw-glow-two" />
      <div className="sw-glow sw-glow-three" />

      {/* Architectural rings */}
      <div className="sw-orbit sw-orbit-one" />
      <div className="sw-orbit sw-orbit-two" />

      {/* Background stars */}
      <div className="sw-stars" />

      <div className="sw-login-content w-full max-w-md">

        {/* Official brand seal */}
        <div className="text-center mb-9">
          <div className="sw-login-crest mx-auto mb-6">
            <div className="sw-crest-ring">
              <div className="sw-crest-inner">
                <Image
                  src="/logo.png"
                  alt="Silent Witness Logo"
                  width={48}
                  height={48}
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <p className="text-[11px] tracking-[0.42em] uppercase text-[#A0B49B] mb-3">
            Silent Witness
          </p>

          <h1 className="text-3xl sm:text-[36px] font-semibold text-[#F1F5F2] tracking-tight">
            Administration
            <span className="block font-normal text-[#A0B49B] mt-1">
              Portal
            </span>
          </h1>

          <p className="text-sm text-[#A9B8B1] mt-4">
            A secure space for campus insights.
          </p>

          {/* Access status */}
          <div className="sw-authority-label">
            <span className="sw-status-dot" />
            SECURE ADMINISTRATIVE ACCESS
          </div>
        </div>

        {/* Authority card */}
        <section className="sw-login-card rounded-2xl p-7 sm:p-9">

          {/* Card top ornament */}
          <div className="sw-card-ornament">
            <span />
            <Shield size={14} strokeWidth={1.3} />
            <span />
          </div>

          <div className="mb-7 mt-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-[#A0B49B]/10 border border-[#A0B49B]/20 flex items-center justify-center text-[#A0B49B]">
                <LockKeyhole size={18} />
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[#F1F5F2]">
                  Restricted Access
                </h2>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#A0B49B] mt-1">
                  Authorised personnel only
                </p>
              </div>
            </div>

            <p className="text-sm text-[#9BAAA6] mt-4">
              Authenticate to enter the administration workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-semibold tracking-[0.16em] text-[#D6DED5] mb-2"
              >
                ADMINISTRATOR IDENTITY
              </label>

              <div className="relative">
                <Fingerprint
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81978A]"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter administrator email"
                  className="sw-login-input w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-[#F1F5F2] placeholder:text-[#77868A] bg-[#101C32]/70 border border-[#526F70]/40"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-[11px] font-semibold tracking-[0.16em] text-[#D6DED5] mb-2"
              >
                ACCESS KEY
              </label>

              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#81978A]"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your access key"
                  className="sw-login-input w-full rounded-xl pl-11 pr-12 py-3.5 text-sm text-[#F1F5F2] placeholder:text-[#77868A] bg-[#101C32]/70 border border-[#526F70]/40"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9BAAA6] hover:text-[#D6DED5] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-200"
              >
                {error}
              </div>
            )}

            {/* Authority button */}
            <button
              type="submit"
              disabled={loading}
              className="sw-login-button group w-full flex items-center justify-center gap-3 rounded-xl py-4 font-semibold text-sm text-[#101C32] bg-gradient-to-r from-[#A0B49B] via-[#D6DED5] to-[#A0B49B] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span>
                {loading ? "Verifying credentials..." : "Authenticate & Enter"}
              </span>

              {!loading && (
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              )}
            </button>
          </form>

          {/* Security divider */}
          <div className="sw-divider flex items-center gap-3 my-7">
            <div className="h-px flex-1 bg-[#526F70]/30" />

            <span className="text-[9px] tracking-[0.24em] text-[#A0B49B] uppercase">
              Protected Environment
            </span>

            <div className="h-px flex-1 bg-[#526F70]/30" />
          </div>

          {/* Access restriction notice */}
          <div className="sw-restriction flex items-start gap-3 rounded-xl p-3">
            <ShieldCheck
              size={18}
              className="text-[#A0B49B] shrink-0 mt-0.5"
            />

            <p className="text-[11px] text-[#A9B8B1] leading-relaxed">
              This portal is reserved for authorised administrators.
              Campus information is handled under privacy-first principles.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center mt-8">
          <div className="sw-footer-line mx-auto mb-4" />

          <p className="text-xs text-[#A0B49B] tracking-[0.2em] uppercase">
            Silent Witness
          </p>

          <p className="text-[10px] text-[#81918C] mt-2 tracking-widest">
            TRUST ISSUES · COLLECTIVE AWARENESS
          </p>

          <p className="text-[10px] text-[#62766F] mt-4">
            © {new Date().getFullYear()} Silent Witness. All rights reserved.
          </p>
        </footer>
      </div>

      <style jsx>{`
        .sw-login {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 50% 0%, rgba(82,111,112,.24), transparent 48%),
            radial-gradient(ellipse at 10% 90%, rgba(160,180,155,.09), transparent 35%),
            #101c32;
        }

        .sw-login-content {
          position: relative;
          z-index: 2;
          animation: pageEnter .9s ease both;
        }

        /* Ambient lighting */
        .sw-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(75px);
          pointer-events: none;
          z-index: -1;
        }

        .sw-glow-one {
          width: 430px;
          height: 430px;
          background: rgba(82,111,112,.2);
          top: -190px;
          left: 50%;
          transform: translateX(-50%);
          animation: glowDrift 9s ease-in-out infinite alternate;
        }

        .sw-glow-two {
          width: 300px;
          height: 300px;
          background: rgba(160,180,155,.11);
          bottom: -120px;
          left: -130px;
          animation: glowDrift 12s ease-in-out infinite alternate-reverse;
        }

        .sw-glow-three {
          width: 280px;
          height: 280px;
          background: rgba(38,59,80,.5);
          right: -100px;
          top: 40%;
          animation: glowDrift 11s ease-in-out infinite alternate;
        }

        /* Night sky */
        .sw-stars {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: -1;
          opacity: .45;
          background-image:
            radial-gradient(1.5px 1.5px at 12% 18%, #d6ded5 99%, transparent),
            radial-gradient(2px 2px at 78% 22%, #a0b49b 99%, transparent),
            radial-gradient(1px 1px at 32% 68%, #d6ded5 99%, transparent),
            radial-gradient(1.5px 1.5px at 88% 76%, #a0b49b 99%, transparent),
            radial-gradient(1px 1px at 62% 12%, #d6ded5 99%, transparent),
            radial-gradient(1px 1px at 18% 83%, #a0b49b 99%, transparent);
          animation: stars 5s ease-in-out infinite alternate;
        }

        /* Background architectural circles */
        .sw-orbit {
          position: absolute;
          left: 50%;
          top: 48%;
          border: 1px solid rgba(160,180,155,.07);
          border-radius: 50%;
          transform: translate(-50%,-50%);
          pointer-events: none;
          z-index: -1;
        }

        .sw-orbit-one {
          width: 650px;
          height: 650px;
          animation: orbitPulse 8s ease-in-out infinite;
        }

        .sw-orbit-two {
          width: 850px;
          height: 850px;
          border-color: rgba(160,180,155,.04);
          animation: orbitPulse 10s ease-in-out infinite reverse;
        }

        /* Authority seal */
        .sw-login-crest {
          position: relative;
          width: 94px;
          height: 94px;
          display: grid;
          place-items: center;
          animation: sealFloat 5s ease-in-out infinite;
        }

        .sw-crest-ring {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          border: 1px solid rgba(160,180,155,.55);
          background: radial-gradient(
            circle,
            rgba(160,180,155,.15),
            rgba(16,28,50,.8)
          );
          box-shadow:
            0 0 25px rgba(160,180,155,.15),
            inset 0 0 20px rgba(160,180,155,.08);
          position: relative;
        }

        .sw-crest-ring::before {
          content: "";
          position: absolute;
          inset: -7px;
          border-radius: 50%;
          border: 1px dashed rgba(160,180,155,.4);
          animation: sealRotate 24s linear infinite;
        }

        .sw-crest-ring::after {
          content: "";
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          border: 1px solid rgba(160,180,155,.1);
        }

        .sw-crest-inner {
          width: 60px;
          height: 60px;
          display: grid;
          place-items: center;
          color: #D6DED5;
          border-radius: 50%;
          background: linear-gradient(145deg,#526F70,#263B50);
          box-shadow: 0 0 20px rgba(160,180,155,.2);
          overflow: hidden;
        }

        /* Administrative status */
        .sw-authority-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin: 17px auto 0;
          color: #A0B49B;
          font-size: 9px;
          letter-spacing: .23em;
          font-weight: 600;
        }

        .sw-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #A0B49B;
          box-shadow: 0 0 10px rgba(160,180,155,.8);
          animation: statusPulse 2s ease-in-out infinite;
        }

        /* Login card */
        .sw-login-card {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid rgba(160,180,155,.28);
          background: linear-gradient(
            145deg,
            rgba(38,59,80,.96),
            rgba(16,28,50,.98)
          );
          box-shadow:
            0 25px 80px rgba(0,0,0,.38),
            0 0 45px rgba(82,111,112,.12),
            inset 0 1px rgba(255,255,255,.05);
          animation: cardEnter 1s cubic-bezier(.2,.8,.2,1) both;
          transition: border-color .35s ease, box-shadow .35s ease;
        }

        .sw-login-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 30px;
          right: 30px;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            #A0B49B,
            transparent
          );
        }

        .sw-login-card::after {
          content: "";
          position: absolute;
          inset: 12px;
          border: 1px solid rgba(160,180,155,.07);
          border-radius: 9px;
          pointer-events: none;
        }

        .sw-login-card:hover {
          border-color: rgba(160,180,155,.42);
          box-shadow:
            0 30px 90px rgba(0,0,0,.43),
            0 0 55px rgba(82,111,112,.17);
        }

        /* Card ornament */
        .sw-card-ornament {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #A0B49B;
          opacity: .75;
        }

        .sw-card-ornament span {
          height: 1px;
          width: 55px;
          background: linear-gradient(90deg,transparent,#A0B49B);
        }

        .sw-card-ornament span:last-child {
          transform: rotate(180deg);
        }

        /* Inputs */
        .sw-login-input {
          transition:
            border-color .25s ease,
            box-shadow .25s ease,
            background .25s ease;
        }

        .sw-login-input:focus {
          outline: none;
          border-color: rgba(160,180,155,.75);
          box-shadow:
            0 0 0 3px rgba(160,180,155,.09),
            0 0 18px rgba(82,111,112,.15);
          background: rgba(214,222,213,.07);
        }

        /* Authenticate button */
        .sw-login-button {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.22);
          letter-spacing: .04em;
          box-shadow:
            0 5px 20px rgba(160,180,155,.13),
            inset 0 1px rgba(255,255,255,.35);
          transition: transform .25s ease, box-shadow .3s ease;
        }

        .sw-login-button::after {
          content: "";
          position: absolute;
          top: -50%;
          left: -100%;
          width: 45%;
          height: 200%;
          transform: rotate(25deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.35),
            transparent
          );
          transition: left .65s ease;
        }

        .sw-login-button:hover::after {
          left: 150%;
        }

        .sw-login-button:hover {
          transform: translateY(-2px);
          box-shadow:
            0 8px 30px rgba(160,180,155,.25),
            0 0 18px rgba(160,180,155,.12);
        }

        .sw-login-button:active {
          transform: translateY(0);
        }

        .sw-login-button:focus-visible {
          outline: 2px solid #D6DED5;
          outline-offset: 4px;
        }

        .sw-restriction {
          background: rgba(160,180,155,.055);
          border: 1px solid rgba(160,180,155,.1);
        }

        .sw-footer-line {
          width: 100px;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(160,180,155,.65),
            transparent
          );
        }

        @keyframes pageEnter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes glowDrift {
          from { opacity: .55; }
          to { opacity: 1; }
        }

        @keyframes stars {
          from { opacity: .2; }
          to { opacity: .5; }
        }

        @keyframes orbitPulse {
          0%,100% {
            opacity: .4;
            transform: translate(-50%,-50%) scale(.97);
          }
          50% {
            opacity: .9;
            transform: translate(-50%,-50%) scale(1.03);
          }
        }

        @keyframes sealRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes sealFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        @keyframes statusPulse {
          0%,100% {
            opacity: .55;
            box-shadow: 0 0 4px rgba(160,180,155,.4);
          }
          50% {
            opacity: 1;
            box-shadow: 0 0 13px rgba(160,180,155,.9);
          }
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(22px) scale(.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 480px) {
          .sw-login-card {
            padding: 24px 20px;
          }

          .sw-authority-label {
            font-size: 8px;
            letter-spacing: .16em;
          }

          .sw-orbit-one {
            width: 450px;
            height: 450px;
          }

          .sw-orbit-two {
            width: 580px;
            height: 580px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sw-glow,
          .sw-stars,
          .sw-orbit,
          .sw-login-crest,
          .sw-crest-ring::before,
          .sw-status-dot,
          .sw-login-card,
          .sw-login-content {
            animation: none;
          }

          .sw-login-button,
          .sw-login-input {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
