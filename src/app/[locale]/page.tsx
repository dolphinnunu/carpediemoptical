import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function Home() {
  const t = useTranslations();

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          SECTION 0 — HERO (v11: compact 50/50 + geometry)
          ═══════════════════════════════════════════════════ */}
      <section className="hero-section border-b-4 border-[#121212]">
        {/* Left — White bg, title + yellow accent circle */}
        <div className="hero-left">
          <h1 className="hero-title mb-6">
            <span className="block">{t("home.hero.line1")}</span>
            <span className="block text-[#D02020]">{t("home.hero.line2")}</span>
            <span className="block text-[#1040C0]">{t("home.hero.line3")}</span>
          </h1>
        </div>

        {/* Right — Blue dot pattern + geometric composition (centered) */}
        <div className="hero-right">
          <div className="hr-diamond" />
          <div className="hr-circle" />
          <div className="hr-square">
            <div className="hr-inner-tri" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          UNIFIED 2×2 GRID (v11: continuous below hero)
          TL=body+buttons | TR=empty blue | BL=red composition | BR=text+dots
          ═══════════════════════════════════════════════════ */}
      <div className="uni-grid">
        {/* TL: White — body text + buttons + avatars */}
        <div className="ug-cell ug-tl">
          <p className="ug-body-text">
            {t("home.hero.subtitle")}
          </p>
          <div className="ug-buttons">
            <Link href="/contact" className="btn-bauhaus btn-red">
              {t("home.hero.cta")}
            </Link>
            <Link href="/products" className="btn-bauhaus btn-outline">
              {t("home.hero.ctaSecondary")}
            </Link>
          </div>
          <div className="avatars">
            <div className="avatar" style={{ background: "#e8c4b8" }} />
            <div className="avatar" style={{ background: "#c4d8e8" }} />
            <div className="avatar" style={{ background: "#d8e8c4" }} />
            <div className="avatar" style={{ background: "#e8d8c4" }} />
            <span className="avatar-text">{t("home.hero.socialProof")}</span>
          </div>
        </div>

        {/* TR: Blue dot pattern — empty, geometry lives in hero */}
        <div className="ug-cell ug-tr" />

        {/* BL: Red bg composition */}
        <div className="ug-cell ug-bl">
          <div className="ug-bl-shapes">
            <div className="ug-bl-circle" />
            <div className="ug-bl-square" />
            <div className="ug-bl-semicircle" />
            <div className="ug-bl-bar" />
          </div>
        </div>

        {/* BR: White — heading + body paragraphs + three color dots */}
        <div className="ug-cell ug-br">
          <h3 className="ug-br-heading">
            Experience The Future Of Team Collaboration With Our Unified, Intelligent Platform Today.
          </h3>
          <div className="ug-br-body">
            <p>{t("home.hero.subtitle")} By harnessing the power of real-time data and smart automation, we empower your team to focus on high-impact innovation.</p>
            <p>Designed with scalability in mind, our infrastructure adapts seamlessly to your growing needs, ensuring performance never falters.</p>
          </div>
          <div className="ug-br-dots">
            <div className="ug-dot-blue" />
            <div className="ug-dot-yellow" />
            <div className="ug-dot-red" />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          STATS — Yellow 4-col with shape badges
          ═══════════════════════════════════════════════════ */}
      <section className="stats-section border-b-4 border-[#121212]">
        <div className="stat-item">
          <div className="stat-badge circle">1</div>
          <div className="stat-number">{t("home.stats.years")}</div>
          <div className="stat-label">{t("home.stats.yearsLabel")}</div>
        </div>
        <div className="stat-item">
          <div className="stat-badge square">2</div>
          <div className="stat-number">{t("home.stats.clients")}</div>
          <div className="stat-label">{t("home.stats.clientsLabel")}</div>
        </div>
        <div className="stat-item">
          <div className="stat-badge diamond"><span>3</span></div>
          <div className="stat-number">{t("home.stats.models")}</div>
          <div className="stat-label">{t("home.stats.modelsLabel")}</div>
        </div>
        <div className="stat-item">
          <div className="stat-badge circle" style={{ background: "var(--bauhaus-red)" }}>4</div>
          <div className="stat-number">{t("home.stats.countries")}</div>
          <div className="stat-label">{t("home.stats.countriesLabel")}</div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SPONSORS — Shape-as-Container design
          ═══════════════════════════════════════════════════ */}
      <section className="sponsors-section">
        <div className="section-header">
          <h2 className="section-title">Our Sponsors</h2>
          <p className="section-subtitle">Design Prompts Is Made Possible By These Amazing Sponsors</p>
        </div>
        <div className="sponsor-grid">
          {/* Left: Circle Container Card */}
          <div className="sponsor-card">
            <div className="sc-img-area">
              <div className="sc-img-circle">
                <div style={{ position: "relative", zIndex: 2 }}>
                  <span className="text-white font-black text-lg">StarterApp</span>
                  <span className="text-xs font-bold text-gray-400 ml-3 bg-white px-3 py-1 rounded-full">Ship Your SaaS</span>
                </div>
                <div className="mt-4" style={{ position: "relative", zIndex: 2 }}>
                  <span className="text-[#B088F9] font-bold text-xl leading-tight block">Ship products,<br/>not plumbing</span>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">AI first Next.js starter kit with modern tech</p>
                </div>
              </div>
            </div>
            <div className="sc-body">
              <h3 className="sc-title">StarterApp</h3>
              <p className="sc-desc">Done-for-you SaaS foundation — AI-first, context-engineered. Auth, billing, dashboards ready out of the box.</p>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide border-b-2 border-[#D02020] hover:gap-2 transition-all">
                Learn More →
              </a>
            </div>
          </div>
          {/* Right: Blue Border Rounded Rect Container */}
          <div className="sponsor-card">
            <div className="sc-img-rect-wrap">
              <div className="sc-img-rect">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.35"><path d="M12 5v14M5 12h14"/></svg>
                <span className="font-bold text-lg text-gray-500">Your Logo Here</span>
                <span className="text-sm text-gray-600">Become a Sponsor</span>
              </div>
            </div>
            <div className="sc-body">
              <h3 className="sc-title">Your Brand Here</h3>
              <p className="sc-desc">Reach thousands of designers and developers actively seeking tools to elevate their craft.</p>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide border-b-2 border-[#D02020] hover:gap-2 transition-all">
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOG / PRODUCTS — Blue bg, 3 cards
          ═══════════════════════════════════════════════════ */}
      <section className="blog-section" id="products">
        <div className="section-header" style={{ paddingTop: 0 }}>
          <h2 className="section-title" style={{ borderBottom: "3px solid white", display: "inline-block", paddingBottom: "var(--space-md)" }}>
            Latest Insights From<br/>The Acme Blog
          </h2>
        </div>
        <div className="blog-grid">
          <article className="blog-card">
            <div className="blog-img-wrapper">
              <img className="blog-img-inner" src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=225&fit=crop" alt="Team productivity" />
            </div>
            <div className="blog-body">
              <div className="blog-meta"><span className="date">2025-01-15</span> · <span className="author">Sarah Chen</span></div>
              <h3 className="blog-card-title">Boosting Team Productivity With AI</h3>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide border-b-2 border-[#D02020] mt-4 hover:gap-2 transition-all">Read Article →</a>
            </div>
          </article>
          <article className="blog-card">
            <div className="blog-img-wrapper">
              <img className="blog-img-inner" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=225&fit=crop" alt="Future collaboration" />
            </div>
            <div className="blog-body">
              <div className="blog-meta"><span className="date">2025-01-10</span> · <span className="author">Marcus Rodriguez</span></div>
              <h3 className="blog-card-title">The Future Of Collaboration: Real-Time Sync</h3>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide border-b-2 border-[#D02020] mt-4 hover:gap-2 transition-all">Read Article →</a>
            </div>
          </article>
          <article className="blog-card">
            <div className="blog-img-wrapper">
              <img className="blog-img-inner" src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=225&fit=crop" alt="Global teams" />
            </div>
            <div className="blog-body">
              <div className="blog-meta"><span className="date">2025-01-05</span> · <span className="author">Elena Popov</span></div>
              <h3 className="blog-card-title">Scaling With Global Teams</h3>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-bold uppercase tracking-wide border-b-2 border-[#D02020] mt-4 hover:gap-2 transition-all">Read Article →</a>
            </div>
          </article>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURES — Gray bg, 3×2 cards with corner dots
          ═══════════════════════════════════════════════════ */}
      <section className="features-section" id="solutions">
        <div className="features-grid">
          {[
            { key: "uv", color: "#D02020", icon: "●", dotClass: "red" },
            { key: "moq", color: "#1040C0", icon: "▲", dotClass: "blue" },
            { key: "samples", color: "#F0C020", icon: "■", dotClass: "yellow" },
            { key: "branding", color: "#D02020", icon: "●", dotClass: "red" },
            { key: "shipping", color: "#1040C0", icon: "◆", dotClass: "blue" },
            { key: "qc", color: "#F0C020", icon: "■", dotClass: "yellow" },
          ].map((item) => (
            <div key={item.key} className="card-bauhaus relative">
              <div className={`fc-dot ${item.dotClass}`} />
              <div className="fc-icon-box">
                <span className="text-2xl" style={{ color: item.color }}>{item.icon}</span>
              </div>
              <h3 className="fc-title">{t(`home.benefits.items.${item.key}.title`)}</h3>
              <p className="fc-desc">{t(`home.benefits.items.${item.key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          HOW IT WORKS — Steps (white bg)
          ═══════════════════════════════════════════════════ */}
      <section className="steps-section" id="about">
        <div className="section-header">
          <h2 className="section-title">How Carpe Diem Works</h2>
        </div>
        <div className="steps-grid">
          {[
            { num: "1", key: "step1", color: "#D02020", bgClass: "red-bg" },
            { num: "2", key: "step2", color: "#1040C0", bgClass: "blue-bg" },
            { num: "3", key: "step3", color: "#F0C020", bgClass: "yellow-bg" },
            { num: "4", key: "step4", color: "#D02020", bgClass: "red-bg" },
          ].map((item) => (
            <div key={item.key} className="step-item">
              <div className={`step-num ${item.bgClass}`}>
                {item.bgClass === "yellow-bg" ? <span>{item.num}</span> : item.num}
              </div>
              <h4 className="step-title">{t(`home.process.${item.key}.title`)}</h4>
              <p className="step-desc">{t(`home.process.${item.key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          WHY CHOOSE US — Red section cards
          ═══════════════════════════════════════════════════ */}
      <section className="benefits-section">
        <div className="section-header">
          <h2 className="section-title text-white">Why Teams Choose Us</h2>
        </div>
        <div className="benefits-grid">
          {["uv", "moq", "samples"].map((key) => (
            <div key={key} className="benefit-card">
              <h4 className="benefit-title">{t(`home.benefits.items.${key}.title`)}</h4>
              <p className="benefit-desc">{t(`home.benefits.items.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TESTIMONIALS — Light gray
          ═══════════════════════════════════════════════════ */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">Trusted By Innovative Teams</h2>
        </div>
        <div className="t-grid">
          {[
            { quote: "This platform transformed how our distributed team works together. We've cut meeting time by 60%.", name: "Alex Thompson", role: "CTO, TechFlow Inc", color: "#D02020" },
            { quote: "The automation features alone saved us 20+ hours per week. ROI was immediate and obvious.", name: "Maria Garcia", role: "VP Operations, ScaleUp", color: "#1040C0" },
            { quote: "Finally, a tool that doesn't get in the way. It just works — beautifully and reliably.", name: "James Park", role: "Founder, Studio Nine", color: "#F0C020" },
          ].map((item) => (
            <div key={item.name} className="t-card">
              <p className="t-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="t-author">{item.name}</div>
              <div className="t-role">{item.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          PRICING — Yellow bg
          ═══════════════════════════════════════════════════ */}
      <section className="pricing-section">
        <div className="section-header">
          <h2 className="section-title">Simple Transparent Pricing</h2>
        </div>
        <div className="pricing-grid">
          <div className="price-card">
            <h3 className="price-name">Starter</h3>
            <div className="price-amount">$19<span style={{ fontSize: "18px", fontWeight: 500 }}>/mo</span></div>
            <ul className="price-feature-list">
              <li>Up to 5 team members</li>
              <li>10 GB storage</li>
              <li>Basic analytics</li>
              <li>Email support</li>
            </ul>
            <Link href="/contact" className="btn-bauhaus btn-outline w-full">Get Started</Link>
          </div>
          <div className="price-card featured">
            <h3 className="price-name">Pro</h3>
            <div className="price-amount">$49<span style={{ fontSize: "18px", fontWeight: 500 }}>/mo</span></div>
            <ul className="price-feature-list">
              <li>Up to 25 team members</li>
              <li>100 GB storage</li>
              <li>Advanced analytics</li>
              <li>Priority support</li>
              <li>API access</li>
            </ul>
            <Link href="/contact" className="btn-bauhaus btn-red w-full">Get Started</Link>
          </div>
          <div className="price-card">
            <h3 className="price-name">Enterprise</h3>
            <div className="price-amount">Custom</div>
            <ul className="price-feature-list">
              <li>Unlimited team members</li>
              <li>Unlimited storage</li>
              <li>Custom integrations</li>
              <li>Dedicated support</li>
              <li>SLA guarantee</li>
            </ul>
            <Link href="/contact" className="btn-bauhaus btn-outline w-full">Contact Sales</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FAQ ACCORDION — White bg
          ═══════════════════════════════════════════════════ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-0 px-6 lg:px-12">
          {[
            { q: "What is Carpe Diem Optical?", a: "Carpe Diem Optical is a premium B2B eyewear platform connecting manufacturers with global buyers." },
            { q: "How does the OEM process work?", a: "Our OEM process follows a structured 5-stage workflow: design consultation → prototype development → sample approval → mass production → quality inspection and shipping." },
            { q: "What is the minimum order quantity?", a: "MOQ varies by frame style. Standard acetate frames start at 300 pcs/style, metal frames at 500 pcs/style." },
            { q: "Do you offer international shipping?", a: "Yes, we ship to over 60 countries worldwide with DDP options for major markets." },
            { q: "How long does production take?", a: "Standard production lead time is 25-35 days from sample approval. Rush orders can be expedited to 15-20 days." },
          ].map((item, i) => (
            <details key={i} className="accordion-item" open={i === 0}>
              <summary>{item.q}</summary>
              <div className="accordion-content">{item.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA — Yellow with large shapes
          ═══════════════════════════════════════════════════ */}
      <section className="cta-section border-b-4 border-[#121212]" id="contact">
        <div className="cta-deco-circle"></div>
        <div className="cta-deco-square"></div>
        <div className="cta-content">
          <h2 className="cta-title">{t("home.cta.title")}</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/contact" className="btn-bauhaus btn-red">START FREE TRIAL</Link>
            <Link href="/products" className="btn-bauhaus btn-outline" style={{ background: "white" }}>CONTACT SALES</Link>
          </div>
        </div>
      </section>
    </>
  );
}
