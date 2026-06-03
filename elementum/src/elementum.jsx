import { useState, useEffect, useRef, useCallback } from "react";

const NAV_ITEMS = [
  { label: "Home",     id: "home" },
  { label: "Studio",   id: "studio" },
  { label: "Services", id: "services" },
  { label: "Contact",  id: "contact" },
  { label: "FAQs",     id: "faqs" },
];

const testimonials = [
  {
    text: "Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable.",
    name: "Alex R.",
  },
  {
    text: "The team at Elementum transformed our brand identity completely. Their strategic thinking and bold creative approach set them apart from any agency we've worked with before.",
    name: "Marcus T.",
  },
  {
    text: "Working with Elementum was a game-changer. They didn't just build a product — they understood our vision and pushed it further than we imagined possible.",
    name: "Priya S.",
  },
];

const services = [
  { category: "Office of multiple interest content", title: "Collaborative & partnership" },
  { category: "The hanger US Air force digital experimental", title: "We talk about our weight" },
  { category: "Delta faucet content, social, digital", title: "Piloting digital confidence" },
];

const floatingAvatars = [
  { top: "10%", left: "6%",  size: 80,  img: "https://randomuser.me/api/portraits/men/41.jpg" },
  { top: "4%",  left: "26%", size: 100, img: "https://randomuser.me/api/portraits/men/55.jpg" },
  { top: "18%", left: "48%", size: 112, img: "https://randomuser.me/api/portraits/men/62.jpg" },
  { top: "6%",  left: "71%", size: 115, img: "https://randomuser.me/api/portraits/men/77.jpg", outlined: true },
  { top: "26%", left: "2%",  size: 88,  img: "https://randomuser.me/api/portraits/men/33.jpg" },
  { top: "36%", left: "33%", size: 106, img: "https://randomuser.me/api/portraits/men/28.jpg" },
  { top: "30%", left: "84%", size: 94,  img: "https://randomuser.me/api/portraits/women/77.jpg" },
];

const testimonialAvatars = [
  { top: "6%",  left: "2%",   size: 72  },
  { top: "42%", left: "0%",   size: 56  },
  { top: "72%", left: "3%",   size: 64  },
  { top: "16%", left: "13%",  size: 108 },
  { top: "4%",  right: "3%",  size: 72  },
  { top: "30%", right: "5%",  size: 60  },
  { top: "58%", right: "0%",  size: 108 },
];

export default function ElementumWebsite() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeSection, setActiveSection]         = useState("home");
  const sectionRefs = useRef({});

  const assignRef = (id) => (el) => { if (el) sectionRefs.current[id] = el; };

  const scrollTo = useCallback((id) => {
    const el = sectionRefs.current[id];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Highlight active nav link via IntersectionObserver
  useEffect(() => {
    const ratios = {};
    const observers = NAV_ITEMS.map(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          ratios[id] = entry.intersectionRatio;
          const best = Object.entries(ratios).sort((a, b) => b[1] - a[1])[0];
          if (best && best[1] > 0) setActiveSection(best[0]);
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#f5f3f0", color: "#111", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── NAV ── */
        .nav-link {
          color: #555;
          text-decoration: none;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          padding: 6px 2px;
          position: relative;
          cursor: pointer;
          border: none; background: none;
          transition: color 0.2s;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 2px;
          background: #FF3CAC;
          border-radius: 2px;
          transition: width 0.25s ease;
        }
        .nav-link:hover { color: #111; }
        .nav-link:hover::after { width: 100%; }
        .nav-link.active { color: #111; font-weight: 700; }
        .nav-link.active::after { width: 100%; }

        /* ── TYPOGRAPHY ── */
        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(42px, 6.5vw, 84px);
          font-weight: 800;
          line-height: 1.06;
          letter-spacing: -0.02em;
          color: #111;
        }
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(32px, 4.5vw, 60px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        /* ── HIGHLIGHTS ── */
        .hl-green { background: #b6f7c1; border-radius: 8px; padding: 2px 10px; }
        .hl-pink  { background: #FFB8E0; border-radius: 12px; padding: 4px 16px; }

        /* ── AVATARS ── */
        .avatar-circle   { border-radius: 50%; object-fit: cover; display: block; }
        .avatar-outlined { border: 3px solid #7C3AED; border-radius: 8px; object-fit: cover; display: block; }

        /* ── SERVICE ROWS ── */
        .service-row {
          display: flex; align-items: center;
          padding: 26px 8px;
          border-bottom: 1px solid #e0ddd8;
          cursor: pointer; border-radius: 6px;
        }
        .service-row:hover { background: #fafafa; }
        .service-row:hover .svc-arrow { transform: translateX(6px); color: #FF3CAC; }
        .svc-arrow { font-size: 22px; color: #aaa; margin-left: auto; transition: transform 0.2s, color 0.2s; }

        /* ── TESTIMONIAL ── */
        .t-box {
          background: #eef8ee; border-radius: 24px;
          padding: 36px 44px; max-width: 520px; margin: 0 auto;
          font-size: 15px; line-height: 1.78; color: #333;
          animation: fadeUp 0.5s ease both;
        }
        @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        .quote { font-family: Georgia, serif; font-size: 56px; line-height: 0.8; color: #c0d8c0; }

        /* ── DOTS ── */
        .dot { width:8px; height:8px; border-radius:50%; background:#ccc; cursor:pointer; transition: background .3s, width .3s; }
        .dot.on { background:#111; width:24px; border-radius:4px; }

        /* ── READ MORE ── */
        .rm { display:inline-flex; align-items:center; gap:10px; font-size:13px; font-weight:600; color:#111; cursor:pointer; text-decoration:none; }
        .rm:hover { color:#FF3CAC; }
        .rm-line { width:44px; height:1px; background:currentColor; }

        /* ── FOOTER ── */
        .fc h4 { font-family:'Syne',sans-serif; font-size:14px; font-weight:700; margin-bottom:16px; }
        .fc a  { display:block; color:#555; text-decoration:none; font-size:13px; margin-bottom:9px; transition:color .2s; }
        .fc a:hover { color:#111; }

        /* ── SUBSCRIBE BTN ── */
        .sub-btn {
          background:#111; color:#fff; border:none;
          padding:15px 40px; border-radius:100px;
          font-size:15px; font-family:'DM Sans',sans-serif;
          cursor:pointer; margin-top:24px;
          transition: transform .2s, box-shadow .2s;
        }
        .sub-btn:hover { transform:translateY(-2px); box-shadow:0 8px 24px rgba(0,0,0,.2); }

        /* ── FLOAT ANIMATION ── */
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-10px); }
        }
      `}</style>

      {/* ════════════════ NAVBAR ════════════════ */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 52px", background: "#f5f3f0",
        position: "sticky", top: 0, zIndex: 100,
        borderBottom: "1px solid rgba(0,0,0,0.07)",
        backdropFilter: "blur(8px)",
      }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 21, letterSpacing: "-0.02em", cursor: "pointer" }}
          onClick={() => scrollTo("home")}>
          Elementum
        </span>

        <div style={{ display: "flex", gap: 32 }}>
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              className={`nav-link${activeSection === id ? " active" : ""}`}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5, cursor: "pointer" }}>
          <span style={{ display: "block", width: 26, height: 2, background: "#111", borderRadius: 2 }} />
          <span style={{ display: "block", width: 26, height: 2, background: "#111", borderRadius: 2 }} />
        </div>
      </nav>

      {/* ════════════════ HERO ════════════════ */}
      <section id="home" ref={assignRef("home")}
        style={{ position: "relative", padding: "60px 52px 0", minHeight: "84vh", overflow: "hidden", background: "#f5f3f0" }}>

        {/* Purple blob top-right */}
        <div style={{ position: "absolute", top: 56, right: 76, width: 78, height: 96,
          background: "#7C3AED", borderRadius: "50% 50% 0 50%", opacity: 0.92 }} />

        {/* Squiggly left lines */}
        <svg style={{ position: "absolute", left: 0, top: 110, pointerEvents: "none" }} width="58" height="200" viewBox="0 0 58 200">
          <path d="M38 0 C8 40, 58 80, 18 120 C-8 160, 48 180, 28 200" stroke="#111" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
        <svg style={{ position: "absolute", left: 10, top: 210, pointerEvents: "none" }} width="50" height="150" viewBox="0 0 50 150">
          <path d="M32 0 C4 28, 50 58, 12 96 C-4 124, 42 140, 22 150" stroke="#FF7A7A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>

        {/* Hero headline */}
        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <h1 className="hero-title">
            The thinkers and<br />
            doers were <span className="hl-pink">changing</span><br />
            the <span className="hl-green">status</span> Quo with
          </h1>
          <p style={{ marginTop: 28, fontSize: 15, color: "#666", maxWidth: 460, margin: "28px auto 0", lineHeight: 1.72 }}>
            We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
          </p>
        </div>

        {/* Floating avatars — no name tags */}
        <div style={{ position: "relative", height: 310, marginTop: 28 }}>
          {floatingAvatars.map((a, i) => (
            <div key={i} style={{
              position: "absolute", top: a.top, left: a.left, right: a.right,
              animation: `float ${3.2 + i * 0.35}s ease-in-out infinite`,
              animationDelay: `${i * 0.28}s`,
              zIndex: 2,
            }}>
              {a.outlined
                ? <img src={a.img} alt="" width={a.size} height={a.size} className="avatar-outlined" />
                : <img src={a.img} alt="" width={a.size} height={a.size} className="avatar-circle" />
              }
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════ STUDIO ════════════════ */}
      <section id="studio" ref={assignRef("studio")}
        style={{ padding: "80px 52px", background: "#fff", position: "relative", overflow: "hidden" }}>

        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#fff5f8 0%,#fff 60%)", pointerEvents: "none" }} />
        {/* Triangles */}
        <div style={{ position: "absolute", top: 20, right: 80, width: 0, height: 0,
          borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderBottom: "46px solid #FF3CAC", opacity: .85 }} />
        <div style={{ position: "absolute", bottom: 80, left: 40, width: 0, height: 0,
          borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderBottom: "36px solid #FF3CAC", opacity: .65 }} />
        {/* Wavy line */}
        <svg style={{ position: "absolute", top: 24, right: 0, pointerEvents: "none" }} width="300" height="70" viewBox="0 0 300 70">
          <path d="M0 35 Q75 8, 150 35 Q225 62, 300 35" stroke="#FF7A7A" strokeWidth="2" fill="none"/>
        </svg>

        <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center", position: "relative", zIndex: 1 }}>
          <div>
            <div style={{ border: "2px solid #111", borderRadius: 14, padding: "28px 30px" }}>
              <h2 className="section-title" style={{ fontSize: "clamp(26px,3.2vw,40px)", marginBottom: 14 }}>
                Tomorrow should<br />be better than <span style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>today</span>
              </h2>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.74, marginBottom: 20 }}>
                We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe.
              </p>
              <a href="#" className="rm">Read more <span className="rm-line" /></a>
            </div>
          </div>
          <div style={{ borderRadius: 20, overflow: "hidden", height: 240 }}>
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=80"
              alt="Team meeting" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        <div style={{ maxWidth: 1080, margin: "52px auto 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center", position: "relative", zIndex: 1 }}>
          <div style={{ borderRadius: 20, overflow: "hidden", height: 230 }}>
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&q=80"
              alt="Collaboration" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <h2 className="section-title" style={{ fontSize: "clamp(26px,3.2vw,44px)", marginBottom: 14 }}>
              <span className="hl-green">See</span> how we can<br />help you progress
            </h2>
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.74, marginBottom: 20 }}>
              We add a layer of fearless insights and action that allows change‑makers to accelerate their progress in areas such as brand, design, digital, comms and social research.
            </p>
            <a href="#" className="rm">Read more <span className="rm-line" /></a>
          </div>
        </div>
      </section>

      {/* ════════════════ SERVICES ════════════════ */}
      <section id="services" ref={assignRef("services")}
        style={{ padding: "80px 52px", background: "#f5f3f0", position: "relative", overflow: "hidden" }}>

        <svg style={{ position: "absolute", top: 0, right: 0, pointerEvents: "none" }} width="290" height="110" viewBox="0 0 290 110">
          <path d="M310 18 Q230 78, 150 38 Q70 0, 0 56" stroke="#FF7A7A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>

        <div style={{ maxWidth: 840, margin: "0 auto" }}>
          <div style={{ width: 46, height: 3, background: "#FF3CAC", borderRadius: 2, marginBottom: 10 }} />
          <h2 className="section-title" style={{ marginBottom: 6 }}>
            What we <span className="hl-green">can</span><br />offer you!
          </h2>
          <div style={{ width: 136, height: 3, background: "#F5C842", borderRadius: 2, marginBottom: 40 }} />

          {services.map((s, i) => (
            <div key={i} className="service-row">
              <div style={{ width: 176, fontSize: 12, color: "#999", lineHeight: 1.55, flexShrink: 0 }}>{s.category}</div>
              <div style={{ flex: 1, fontFamily: "'Syne',sans-serif", fontSize: "clamp(18px,2.6vw,30px)", fontWeight: 700, letterSpacing: "-0.01em" }}>
                {s.title}
              </div>
              <span className="svc-arrow">→</span>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════ CONTACT (testimonials) ════════════════ */}
      <section id="contact" ref={assignRef("contact")}
        style={{ padding: "80px 52px", background: "#fff", position: "relative", overflow: "hidden" }}>

        <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: "linear-gradient(to bottom,#FF3CAC,#FF7A7A)" }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 4, height: "100%", background: "linear-gradient(to bottom,#FF3CAC,#FF7A7A)" }} />

        <div style={{ maxWidth: 1080, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <h2 className="section-title" style={{ marginBottom: 6 }}>
            What our customer<br />says <span style={{ textDecoration: "underline", textUnderlineOffset: 6 }}>About Us</span>
          </h2>
          <div style={{ width: 116, height: 3, background: "#F5C842", borderRadius: 2, margin: "0 auto 52px" }} />

          <div style={{ position: "relative", minHeight: 340 }}>
            {/* Scattered avatars */}
            {testimonialAvatars.map((a, i) => (
              <div key={i} style={{
                position: "absolute", top: a.top, left: a.left, right: a.right,
                animation: `float ${3.4 + i * 0.32}s ease-in-out infinite`,
                animationDelay: `${i * 0.22}s`,
              }}>
                <img
                  src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? "men" : "women"}/${10 + i * 7}.jpg`}
                  alt="" className="avatar-circle" width={a.size} height={a.size}
                  style={{ border: "3px solid #f0f0f0" }}
                />
              </div>
            ))}

            {/* Testimonial card */}
            <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className="t-box" key={activeTestimonial}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span className="quote">"</span>
                  <span className="quote">"</span>
                </div>
                <p>{testimonials[activeTestimonial].text}</p>
                <p style={{ marginTop: 16, fontWeight: 700, fontSize: 13, color: "#555" }}>
                  — {testimonials[activeTestimonial].name}
                </p>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                {testimonials.map((_, i) => (
                  <div key={i} className={`dot${i === activeTestimonial ? " on" : ""}`}
                    onClick={() => setActiveTestimonial(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ FAQs / NEWSLETTER ════════════════ */}
      <section id="faqs" ref={assignRef("faqs")}
        style={{ padding: "80px 52px", background: "#d5ead5", position: "relative", overflow: "hidden", textAlign: "center" }}>

        {/* Handdrawn arrow */}
        <svg style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-90px)", pointerEvents: "none" }} width="120" height="58" viewBox="0 0 120 58">
          <path d="M60 0 Q82 20, 100 10 Q112 30, 90 50 L100 44 M90 50 L84 40" stroke="#FF7A7A" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
        {/* Purple blob */}
        <div style={{ position: "absolute", right: 76, top: "50%", transform: "translateY(-50%)",
          width: 86, height: 108, background: "#7C3AED", borderRadius: "50% 50% 0 50%", opacity: .92 }} />

        <h2 className="section-title" style={{ fontSize: "clamp(38px,5.5vw,70px)" }}>
          Subscribe to<br />our newsletter
        </h2>
        <p style={{ marginTop: 14, fontSize: 15, color: "#555" }}>To make your stay special and even more memorable</p>
        <button className="sub-btn">Subscribe Now</button>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer style={{ background: "#d5ead5", padding: "48px 52px 24px", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <div style={{ borderTop: "1px solid rgba(0,0,0,0.12)", paddingTop: 36,
            display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40, marginBottom: 40 }}>
            <div className="fc">
              <h4>Company</h4>
              {["Home","Studio","Service","Blog"].map(l => <a key={l} href="#" onClick={() => scrollTo(l.toLowerCase())}>{l}</a>)}
            </div>
            <div className="fc">
              <h4>Terms & Policies</h4>
              {["Privacy Policy","Terms & Conditions","Explore","Accessibility"].map(l => <a key={l} href="#">{l}</a>)}
            </div>
            <div className="fc">
              <h4>Follow Us</h4>
              {["Instagram","LinkedIn","Youtube","Twitter"].map(l => <a key={l} href="#">{l}</a>)}
            </div>
            <div className="fc">
              <h4>Contact</h4>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>1498w Fluton ste, STE<br />2D Chicago, IL 63867.</p>
              <p style={{ fontSize: 13, color: "#555", marginTop: 10 }}>(123) 456789000</p>
              <p style={{ fontSize: 13, color: "#555", marginTop: 4 }}>info@elementum.com</p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(0,0,0,0.1)", paddingTop: 18, textAlign: "center" }}>
            <p style={{ fontSize: 12, color: "#777" }}>©2023 Elementum. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
