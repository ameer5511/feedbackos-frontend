"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const pills = ["Instant Themes", "Pattern Detection", "Actionable Insights"];

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "Up to 500 feedback items/mo, 3 sources, and basic theme tracking.",
    featured: false,
  },
  {
    name: "Growth",
    price: "$29/mo",
    description: "Unlimited items, 10 sources, AI summaries, and export-ready workflows.",
    featured: true,
  },
  {
    name: "Team",
    price: "$79/mo",
    description: "Everything in Growth plus custom integrations, support, and collaboration seats.",
    featured: false,
  },
];

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="landing-page">
        <nav className={`site-nav ${scrolled ? "scrolled" : ""}`}>
          <a href="#hero" className="brand">
            <span className="logo-mark" aria-hidden="true">
              <Image src="/logo-leaf.png" alt="" width={72} height={72} priority />
            </span>
            <span className="brand-name wordmark">FeedbackOS</span>
          </a>

          <div className="nav-group">
            <ul className="nav-links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#footer">Contact</a>
              </li>
            </ul>

            <Link href="/dashboard" className="nav-cta">
              Try FeedbackOS
            </Link>
          </div>
        </nav>

        <section id="hero" className="hero">
          <div className="hero-overlay" />
          <div className="hero-inner">
            <div className="hero-copy revealed">
              <span className="badge glass">AI-Powered Feedback Intelligence</span>
              <p className="line-one">While everything feels calm,</p>
              <h1 className="line-two">
                Your <span className="emphasis">Feedback</span> gets Organized
              </h1>
              <p className="hero-subtitle">
                AI-powered feedback intelligence for teams that move faster
              </p>

              <div className="hero-actions">
                <Link href="/dashboard" className="hero-cta hero-cta-primary">
                  Try FeedbackOS
                </Link>
                <Link href="/dashboard" className="hero-cta hero-cta-secondary">
                  Open Dashboard
                </Link>
              </div>
            </div>

            <div className="hero-card glass revealed">
              <div className="identity-col">
                <Link href="/dashboard" className="hero-brand">
                  <span className="logo-mark" aria-hidden="true">
                    <Image src="/logo-leaf.png" alt="" width={72} height={72} />
                  </span>
                  <span className="hero-brand-name wordmark">FeedbackOS</span>
                </Link>

                <p className="hero-tagline">AI-powered feedback intelligence</p>

                <div className="pill-row">
                  {pills.map((pill, index) => (
                    <span
                      key={pill}
                      className="pill revealed"
                      style={{ transitionDelay: `${100 * (index + 1)}ms` }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <Link href="/dashboard" className="inline-dashboard-cta">
                  Try FeedbackOS
                </Link>
              </div>

              <div className="stats-col">
                <div className="stat-item">
                  <span className="stat-value">10x</span>
                  <span className="stat-label">faster than manual review</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">3</span>
                  <span className="stat-label">sources connected at once</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">&lt; 2 min</span>
                  <span className="stat-label">to first insight</span>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-indicator">˅</div>
        </section>

        <section id="about" className="about">
          <div className="about-inner">
            <h2 className="about-intro">Finally, feedback that works as hard as your team does.</h2>
            <p className="about-body">
              Your users have answers to your biggest product questions. FeedbackOS pulls in
              reviews, support tickets, forms, and NPS responses and turns them into clear themes
              and product direction your team can act on right away.
            </p>
            <p className="about-body">
              The result is faster decisions, sharper roadmaps, and a workspace that always stays
              close to the real voice of the customer.
            </p>

            <Link href="/dashboard" className="cta-btn">
              Try FeedbackOS Now
            </Link>
            <p className="cta-sub">No signup needed. Explore the live product.</p>
          </div>
        </section>

        <section id="pricing" className="pricing">
          <div className="pricing-wrap">
            <h2>Simple, honest pricing</h2>

            <div className="pricing-grid">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`pricing-card ${plan.featured ? "popular" : ""}`}
                >
                  {plan.featured ? <span className="popular-badge">Most Popular</span> : null}
                  <h4>{plan.name}</h4>
                  <div className="price">{plan.price}</div>
                  <p>{plan.description}</p>
                  <Link
                    href="/dashboard"
                    className={`btn ${plan.featured ? "btn-accent" : "btn-ghost"}`}
                  >
                    Get Started
                  </Link>
                </article>
              ))}
            </div>

            <div className="demo-block">
              <h3>See it in action</h3>
              <p>Explore the live dashboard with the landing page and product under one roof.</p>
              <Link href="/dashboard" className="cta-btn cta-btn-demo">
                Try FeedbackOS
              </Link>
            </div>

            <footer className="footer" id="footer">
              <div className="footer-cols">
                <div className="footer-col">
                  <a href="#hero" className="brand">
                    <span className="logo-mark" aria-hidden="true">
                      <Image src="/logo-leaf.png" alt="" width={72} height={72} />
                    </span>
                    <span className="brand-name wordmark">FeedbackOS</span>
                  </a>
                  <p>AI-powered feedback intelligence</p>
                </div>
                <div className="footer-col center">
                  <p>Built by Ameer Muhammed</p>
                  <p>
                    <a
                      href="https://www.linkedin.com/in/ameer-muhammed55/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </p>
                </div>
                <div className="footer-col right">
                  <p>For product discussions:</p>
                  <a href="mailto:ameermuhammed837@gmail.com">ameermuhammed837@gmail.com</a>
                </div>
              </div>
              <div className="footer-bottom">© 2026 FeedbackOS. All rights reserved.</div>
            </footer>
          </div>
        </section>
      </div>

      <style jsx>{`
        .landing-page {
          --text-dark: #0f1117;
          --ivory: #f9fbe7;
          --oxford-blue: #0a1c3a;
          --poly-green: #144429;
          --glass-bg: rgba(255, 255, 255, 0.1);
          --glass-border: rgba(255, 255, 255, 0.22);
          --landing-font: "Avenir Next", "Segoe UI", ui-sans-serif, system-ui, sans-serif;
          --brand-font: "Minigap", "Avenir Next", "Trebuchet MS", "Arial Rounded MT Bold",
            "Segoe UI", sans-serif;
          background: #ffffff;
          color: var(--ivory);
          overflow-x: hidden;
          font-family: var(--landing-font);
        }

        .landing-page :global(*) {
          box-sizing: border-box;
        }

        .site-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 20px 6vw;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          transition: all 0.3s ease;
        }

        .site-nav.scrolled {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        }

        .nav-group {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--ivory);
        }

        .logo-mark {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border-radius: 40%;
          overflow: hidden;
          box-shadow: inset 0 0 0 1px rgba(249, 251, 231, 0.12), 0 2px 10px rgba(0, 0, 0, 0.12);
          background: rgba(255, 255, 255, 0.06);
        }

        .logo-mark :global(img) {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .wordmark {
          font-family: var(--brand-font);
          font-weight: 800;
          font-style: normal;
          letter-spacing: -0.055em;
          color: var(--ivory);
          line-height: 1;
        }

        .brand-name {
          font-size: clamp(1.5rem, 2.85vw, 2rem);
        }

        .nav-links {
          display: flex;
          gap: 24px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a,
        .footer a {
          font-family: var(--landing-font);
          color: rgba(249, 251, 231, 0.82);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .nav-links a:hover,
        .footer a:hover {
          color: var(--ivory);
        }

        .nav-cta,
        .hero-cta,
        .inline-dashboard-cta,
        .cta-btn,
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s ease;
        }

        .nav-cta:hover,
        .hero-cta:hover,
        .inline-dashboard-cta:hover,
        .cta-btn:hover,
        .btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
        }

        .nav-cta {
          border-radius: 999px;
          padding: 11px 18px;
          font-size: 14px;
          font-weight: 700;
          color: var(--ivory);
          background: rgba(249, 251, 231, 0.1);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(249, 251, 231, 0.22);
        }

        .hero {
          min-height: 100vh;
          background: url("/meadow-hero.png") center / cover no-repeat;
          color: var(--ivory);
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          isolation: isolate;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(72, 181, 243, 0.18) 0%, rgba(6, 45, 26, 0.2) 100%);
          z-index: -1;
        }

        .hero-inner {
          width: min(1120px, 92vw);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          padding: 14vh 0 8vh;
        }

        .hero-copy {
          text-align: center;
          max-width: 760px;
          margin-top: 2vh;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.8s ease;
        }

        .hero-copy.revealed,
        .hero-card.revealed {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .glass {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
        }

        .badge {
          display: inline-block;
          border-radius: 999px;
          padding: 8px 16px;
          margin-bottom: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          color: rgba(249, 251, 231, 0.95);
        }

        .line-one {
          font-size: 22px;
          font-weight: 400;
          margin-bottom: 8px;
          text-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
        }

        .line-two {
          font-size: clamp(2.35rem, 5.2vw, 5rem);
          font-weight: 500;
          line-height: 1.05;
          margin: 0 0 14px;
          text-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
        }

        .emphasis {
          font-weight: 800;
        }

        .hero-subtitle {
          font-size: 1.1rem;
          font-family: var(--landing-font);
          font-weight: 600;
          color: rgba(249, 251, 231, 0.84);
          margin: 0;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          gap: 14px;
          margin-top: 28px;
          flex-wrap: wrap;
        }

        .hero-cta {
          min-width: 190px;
          border-radius: 999px;
          padding: 14px 24px;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .hero-cta-primary,
        .inline-dashboard-cta {
          background: rgba(249, 251, 231, 0.18);
          color: var(--ivory);
          border: 1px solid rgba(255, 255, 255, 0.32);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .hero-cta-secondary {
          background: rgba(10, 28, 58, 0.28);
          color: var(--ivory);
          border: 1px solid rgba(249, 251, 231, 0.22);
        }

        .hero-card {
          width: 72%;
          max-width: 860px;
          min-width: 300px;
          border-radius: 30px;
          padding: 34px 38px;
          background:
            linear-gradient(180deg, rgba(161, 181, 104, 0.72), rgba(89, 111, 49, 0.62)),
            rgba(112, 136, 66, 0.58);
          border: 1px solid rgba(246, 248, 218, 0.22);
          backdrop-filter: blur(14px) saturate(110%);
          -webkit-backdrop-filter: blur(14px) saturate(110%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            inset 0 -18px 48px rgba(34, 53, 18, 0.16),
            0 18px 44px rgba(22, 34, 11, 0.18);
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          align-items: stretch;
          margin-bottom: 3.5vh;
          opacity: 0;
          transform: translateY(16px) scale(0.97);
          transition: all 0.6s ease;
        }

        .identity-col {
          padding-right: 26px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 14px;
        }

        .hero-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          width: fit-content;
          text-decoration: none;
        }

        .hero-brand .logo-mark {
          width: 44px;
          height: 44px;
        }

        .hero-brand-name {
          font-size: clamp(1.6rem, 3.2vw, 2rem);
        }

        .hero-tagline {
          color: rgba(247, 249, 228, 0.78);
          font-family: var(--landing-font);
          font-size: 13px;
          font-weight: 600;
        }

        .pill-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .pill {
          background: rgba(239, 243, 205, 0.12);
          border: 1px solid rgba(246, 248, 218, 0.08);
          border-radius: 999px;
          padding: 7px 18px;
          font-family: var(--landing-font);
          font-size: 12px;
          font-weight: 700;
          color: var(--ivory);
          opacity: 0;
          transform: translateX(-8px);
          transition: all 0.4s ease;
        }

        .pill.revealed {
          opacity: 1;
          transform: translateX(0);
        }

        .inline-dashboard-cta {
          margin-top: 6px;
          width: fit-content;
          border-radius: 999px;
          padding: 12px 18px;
          font-family: var(--landing-font);
          font-size: 0.95rem;
          font-weight: 700;
        }

        .stats-col {
          border-left: 1px solid rgba(247, 249, 228, 0.16);
          padding-left: 32px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 18px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .stat-value {
          font-family: var(--landing-font);
          font-size: 34px;
          font-weight: 800;
          color: var(--ivory);
          line-height: 1;
        }

        .stat-label {
          color: rgba(247, 249, 228, 0.72);
          font-family: var(--landing-font);
          font-size: 13px;
          font-weight: 600;
          line-height: 1.4;
        }

        .scroll-indicator {
          position: absolute;
          left: 50%;
          bottom: 26px;
          transform: translateX(-50%);
          color: rgba(249, 251, 231, 0.78);
          font-size: 28px;
          animation: bounce 1.8s infinite;
          user-select: none;
        }

        .about,
        .pricing {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 24px;
          color: var(--ivory);
        }

        .about {
          background: var(--oxford-blue);
        }

        .about-inner {
          width: min(920px, 100%);
          text-align: center;
        }

        .about-intro {
          font-size: clamp(1.75rem, 3.5vw, 2.65rem);
          font-family: var(--landing-font);
          font-weight: 700;
          line-height: 1.22;
          margin: 0 auto 1.75rem;
          max-width: 38rem;
        }

        .about-body {
          max-width: 720px;
          margin: 0 auto 22px;
          color: rgba(249, 251, 231, 0.86);
          font-family: var(--landing-font);
          line-height: 1.76;
          font-size: 1.0625rem;
          font-weight: 500;
          text-align: left;
        }

        .cta-btn {
          background: rgba(249, 251, 231, 0.1);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          color: var(--ivory);
          border-radius: 999px;
          padding: 13px 36px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.01em;
          border: 1px solid rgba(249, 251, 231, 0.22);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(249, 251, 231, 0.12);
        }

        .cta-btn-demo {
          border: 1px solid rgba(249, 251, 231, 0.24);
          box-shadow: 0 4px 22px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(249, 251, 231, 0.15);
        }

        .cta-sub {
          margin-top: 12px;
          color: rgba(249, 251, 231, 0.62);
          font-size: 13px;
        }

        .pricing {
          background: var(--poly-green);
          flex-direction: column;
          justify-content: center;
          padding: 76px 24px 0;
        }

        .pricing-wrap {
          width: min(1080px, 100%);
          margin: 0 auto;
          text-align: center;
        }

        .pricing h2 {
          font-size: clamp(1.8rem, 3vw, 32px);
          font-family: var(--landing-font);
          margin-bottom: 24px;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 26px;
        }

        .pricing-card {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 32px 24px;
          text-align: left;
          transition: all 0.3s ease;
          position: relative;
        }

        .pricing-card:hover {
          transform: translateY(-4px);
        }

        .pricing-card h4 {
          font-family: var(--landing-font);
          font-size: 1.2rem;
          margin: 0 0 8px;
        }

        .price {
          font-family: var(--landing-font);
          font-size: 1.7rem;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .pricing-card p {
          color: rgba(249, 251, 231, 0.76);
          font-family: var(--landing-font);
          line-height: 1.5;
          font-size: 0.94rem;
          min-height: 74px;
          margin-bottom: 16px;
        }

        .popular {
          border: 1px solid rgba(255, 255, 255, 0.28);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        .popular-badge {
          position: absolute;
          top: -12px;
          right: 16px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: var(--ivory);
          border-radius: 999px;
          font-family: var(--landing-font);
          font-size: 11px;
          padding: 5px 10px;
          font-weight: 600;
        }

        .btn {
          border-radius: 999px;
          padding: 11px 20px;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 0.015em;
          width: 100%;
          max-width: 200px;
        }

        .btn-ghost {
          background: rgba(249, 251, 231, 0.07);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(249, 251, 231, 0.2);
          color: rgba(249, 251, 231, 0.95);
        }

        .btn-accent {
          background: rgba(249, 251, 231, 0.13);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          color: var(--ivory);
          border: 1px solid rgba(255, 255, 255, 0.28);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
        }

        .demo-block {
          margin: 10px auto 26px;
          text-align: center;
        }

        .demo-block h3 {
          font-family: var(--landing-font);
          font-size: 1.35rem;
          margin: 0 0 8px;
        }

        .demo-block p {
          color: rgba(249, 251, 231, 0.72);
          font-family: var(--landing-font);
          margin-bottom: 14px;
        }

        .footer {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 26px 0 18px;
          margin-top: auto;
        }

        .footer-cols {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          align-items: center;
          text-align: left;
        }

        .footer-col p {
          color: rgba(249, 251, 231, 0.82);
          font-family: var(--landing-font);
          font-size: 0.9rem;
          margin: 0 0 8px;
        }

        .footer-col.center {
          text-align: center;
        }

        .footer-col.right {
          text-align: right;
        }

        .footer-bottom {
          margin-top: 16px;
          text-align: center;
          color: rgba(249, 251, 231, 0.48);
          font-size: 0.82rem;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
            opacity: 0.6;
          }

          40% {
            transform: translateX(-50%) translateY(-8px);
            opacity: 1;
          }

          60% {
            transform: translateX(-50%) translateY(-3px);
            opacity: 0.85;
          }
        }

        @media (max-width: 980px) {
          .hero-card {
            width: 88%;
          }

          .pricing-grid,
          .footer-cols {
            grid-template-columns: 1fr;
          }

          .pricing-card,
          .footer-col,
          .footer-col.center,
          .footer-col.right {
            text-align: left;
          }

          .about,
          .pricing {
            min-height: auto;
          }
        }

        @media (max-width: 760px) {
          .site-nav {
            padding: 16px 5vw;
            align-items: flex-start;
          }

          .nav-group {
            flex-direction: column;
            align-items: flex-end;
          }

          .nav-links {
            gap: 14px;
          }

          .hero-inner {
            padding-top: 18vh;
          }

          .hero-card {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 20px;
            width: 100%;
          }

          .identity-col {
            padding-right: 0;
          }

          .stats-col {
            border-left: none;
            border-top: 1px solid rgba(255, 255, 255, 0.15);
            padding-left: 0;
            padding-top: 16px;
          }
        }

        @media (max-width: 560px) {
          .site-nav {
            gap: 12px;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: flex-end;
          }

          .hero-actions {
            flex-direction: column;
          }

          .hero-cta,
          .nav-cta,
          .inline-dashboard-cta,
          .cta-btn,
          .btn {
            width: 100%;
          }

          .brand-name {
            font-size: 1.85rem;
          }
        }
      `}</style>
    </>
  );
}
