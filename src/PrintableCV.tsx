import React from 'react';
import './printable.css';

const HEADSHOT = `${import.meta.env.BASE_URL}headshot.jpg`;

export default function PrintableCV() {
  return (
    <div className="cv-wrapper" id="cv-wrapper" style={{background: 'white', color: 'black'}}>
      <div className="cv-container" id="cv-content">

        {/* ── Header ── */}
        <div className="header">
          <div className="header-text">
            <div className="name">Stuart Crowley</div>
            <div className="title-line">Commercial Director &nbsp;·&nbsp; B2B SaaS, Tech &amp; Media &nbsp;·&nbsp; APAC GTM &amp; Revenue Scaling</div>
            <div className="contact-grid">
              <span className="pill location">Based in Singapore &nbsp;·&nbsp; COMPASS Eligible</span>
              <span className="pill">+44 7818 070529</span>
              <span className="pill">scrowley194@gmail.com</span>
              <span className="pill">linkedin.com/in/stuart-crowley-b2b561104</span>
            </div>
          </div>
          <img
            className="header-image"
            src={HEADSHOT}
            alt="Stuart Crowley"
          />
        </div>

        {/* ── Profile ── */}
        <div className="section profile">
          <div className="section-title">Profile</div>
          <p>
            Commercial leader with 8+ years building net-new revenue engines and GTM strategies across B2B SaaS,
            Technology, and Media in APAC, EMEA, and LATAM. Specialise in converting commercial chaos into
            governance-grade frameworks: architecting scalable pipelines, defining SaaS/Media pricing strategies,
            and aligning sales–marketing–CRM operations for aggressive growth.
          </p>
          <p>
            Currently Commercial Director at NEXT.io, reporting to the Managing Director. Built the company's first
            formal commercial and media departments from the ground up. Track record of driving Average Contract
            Value (ACV) from €60K to €100K+, scaling high-margin affiliate revenue to{' '}
            <strong>€400K–€500K a month</strong>, and launching a new category summit in New York, while personally
            building the AI systems the commercial operation runs on.
          </p>
          <p>
            Lived and worked in Singapore from 2019 to 2022 across two senior APAC roles, managing
            multi-million-dollar regional P&amp;Ls and local teams. Now living in Singapore again.
          </p>
        </div>

        {/* ── Signature Wins ── */}
        <div className="section">
          <div className="section-title">Signature Wins</div>
          <div className="wins">
            {[
              ['€5M+', 'Built NEXT.io\'s most profitable division, growing Media 3× in 18 months'],
              ['2,200+', 'Registered for the summit I launched in New York, with 1,600+ on site'],
              ['65%+', 'Growth in average contract value, from €60K to €100K+, with better margins'],
              ['10+', 'AI systems designed, shipped and run hands-on, including nine AI agents'],
              ['40,000+', 'CRM record updates made in a day by a cleaning agent I built'],
              ['5', 'Teams led at NEXT.io: Media, Sales, Marketing, CRM and Relationships'],
            ].map(([n, t]) => (
              <div className="win" key={n}>
                <div className="win-number">{n}</div>
                <div className="win-text">{t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Core Competencies ── */}
        <div className="section">
          <div className="section-title">Core Competencies</div>
          <div className="competencies">
            <div className="competency">
              <span className="competency-label">Commercial Strategy: </span>
              GTM architecture, SaaS &amp; media pricing governance, ACV optimisation, P&amp;Q modelling
            </div>
            <div className="competency">
              <span className="competency-label">Sales &amp; Pipeline Ops: </span>
              Deep CRM data modelling, rigorous pipeline forecasting, coverage tracking, key account scaling
            </div>
            <div className="competency">
              <span className="competency-label">Marketing &amp; Demand Gen: </span>
              Department building, SEO/Affiliate growth, cost-per-MQL reduction, speed-to-lead
            </div>
            <div className="competency">
              <span className="competency-label">AI &amp; Systems Architecture: </span>
              Autonomous AI agents (Claude Code/MCP), no-code building (Softr/Airtable), CRM integration logic
            </div>
            <div className="competency">
              <span className="competency-label">Regional Leadership: </span>
              Deep APAC operational experience; scaled cross-functional local teams and regional P&amp;Ls
            </div>
            <div className="competency">
              <span className="competency-label">Sector Expertise: </span>
              B2B SaaS, Enterprise Technology, iGaming, B2B Media, Professional Events
            </div>
          </div>
        </div>

        {/* ── Professional Experience ── */}
        <div className="section">
          <div className="section-title">Professional Experience</div>

          <div className="role role-splits">
            <div className="role-header">
              <span className="role-company">NEXT.io</span>
              <span className="role-meta">Oct 2025 – Present &nbsp;·&nbsp; Singapore (remote)</span>
            </div>
            <div className="role-position">Commercial Director</div>
            <div className="role-context">
              Promoted to establish and lead the company's first formal Commercial Department, reporting directly
              to the Managing Director. Has led five teams (Media, Sales, Marketing, CRM and Relationships),
              currently 16 people across three. Direct reports have included the Sales Director and Marketing Director.
              Accountable for P&amp;L, pipeline architecture, pricing strategy, and multi-vertical product expansion.
            </div>
            <ul className="role-achievements">
              <li>
                <strong>ACV &amp; Margin Growth:</strong> Drove Average Contract Value (ACV) from €60K to over
                €100K by overhauling pricing strategies. Introduced tiered discount authorities, replacing
                informal norms and driving an estimated <strong>18% blended margin uplift</strong>.
              </li>
              <li>
                <strong>Pipeline Forecasting &amp; CRM Rigour:</strong> Overhauled HubSpot commercial intelligence
                across a multi-vertical <strong>€7M+ active pipeline</strong> spanning Events, Media, and
                Community. Improved coverage ratios and forecasting
                accuracy by resolving unclassified deal aging and funnel breakdowns.
              </li>
              <li>
                <strong>Marketing Restructure:</strong> Rebuilt marketing into a four-pillar model (Brand, Event,
                Media, Commercial). Recruited Director of Marketing, improving speed-to-lead and reducing
                cost-per-MQL.
              </li>
              <li>
                <strong>New Category Launch:</strong> Architected the full GTM for NEXTPredict, NEXT.io's
                institutional prediction-markets summit in New York: positioning, phased pricing ladder and
                two-layer revenue model. The first edition (Oct 2026) drew{' '}
                <strong>2,200+ registrations and 1,600+ people on site from 1,000+ companies</strong>. Personally opened five sponsorships, sourced
                16 speakers and moderators, and brought in 340+ registrations.
              </li>
              <li>
                <strong>Autonomous AI Demand Engine:</strong> Designed and built a Claude-powered outreach engine
                that runs unattended every weekday: reconciling the mailbox, scoring targets, researching
                personalised hooks, drafting voice-calibrated emails behind an automated linter, and shipping a
                daily sales brief. Its market map covers 2,100+ companies.
              </li>
              <li>
                <strong>NEXT OS:</strong> Engineered a personal commercial operating system: scheduled AI
                routines pulling from HubSpot, Outlook, Fathom, Monday.com, and Bizzabo via MCP into an
                encrypted data layer, compiled twice daily into one brief with a decision engine.
              </li>
              <li>
                <strong>AI Agent Team &amp; CRM Clean-Up:</strong> Built nine specialised agents for deals, market
                intelligence, demand and sales enablement, with evals and a human send gate, plus a HubSpot
                cleaning agent that made <strong>40,000+ record updates in a day</strong>.
              </li>
              <li>
                <strong>2027 Commercial Plan:</strong> Rebuilt the commercial offer across 11 revenue lines, with
                interactive rate-card sites and a live reservations board for the sales team.
              </li>
            </ul>
          </div>

          <div className="role">
            <div className="role-header">
              <span className="role-company">NEXT.io</span>
              <span className="role-meta">May 2024 – Oct 2025 &nbsp;·&nbsp; Remote</span>
            </div>
            <div className="role-position">Head of Media</div>
            <div className="role-context">
              Recruited to lead a brand new Media team, created for the role. Transformed the division into the company's
              most profitable business unit within 18 months.
            </div>
            <ul className="role-achievements">
              <li>
                <strong>High-Margin Affiliate Engine:</strong> Built an SEO-driven affiliate module leveraging
                domain authority and premium backlinks, scaling this net-new channel to{' '}
                <strong>€400K–€500K in monthly revenue</strong>.
              </li>
              <li>
                <strong>Recurring Revenue Products:</strong> Launched the Research &amp; Insights division,
                securing enterprise deals at <strong>€80K–€100K+</strong> and supporting client retention across the
                company.
              </li>
              <li>
                <strong>Revenue Scale:</strong> Took the division{' '}
                <strong>3× in 18 months to €5M+ annualised revenue</strong>, the company's most profitable
                business unit, across affiliate, podcast, video, and display advertising.
              </li>
            </ul>
          </div>

          <div className="role">
            <div className="role-header">
              <span className="role-company">CloserStill Media</span>
              <span className="role-meta">Aug 2022 – May 2024 &nbsp;·&nbsp; London &amp; Singapore</span>
            </div>
            <div className="role-position">Global Marketing Manager &nbsp;·&nbsp; Editor of Techerati</div>
            <div className="role-context">
              Managed a team of 6, leading content marketing and demand generation for the Tech Portfolio.
              Strategic bridge between European and APAC markets.
            </div>
            <ul className="role-achievements">
              <li>
                Delivered culturally adapted GTM strategies bridging EMEA and APAC audiences across AI, SaaS,
                and Cybersecurity verticals.
              </li>
              <li>
                Launched multi-market B2B content partnerships generating high-quality MQLs. Achieved{' '}
                <strong>120% website traffic growth and 135% LinkedIn follower uplift</strong>.
              </li>
            </ul>
          </div>

          <div className="role">
            <div className="role-header">
              <span className="role-company">Microgaming</span>
              <span className="role-meta">Mar 2021 – Aug 2022 &nbsp;·&nbsp; Singapore</span>
            </div>
            <div className="role-position">Head of Brand &amp; Content (APAC)</div>
            <div className="role-context">
              Managed an APAC P&amp;L of ~$2.5M and a cross-functional team of 8, driving end-to-end brand
              strategy and creative direction across the Asian market.
            </div>
            <ul className="role-achievements">
              <li>
                Directed digital transformation projects across six companies, delivering measurable visibility
                gains and a <strong>35% uplift in regional conversion rates</strong> across APAC.
              </li>
              <li>
                Established scalable content ecosystems and brand playbooks across B2B2C channels.
              </li>
            </ul>
          </div>

          <div className="role">
            <div className="role-header">
              <span className="role-company">W.Media</span>
              <span className="role-meta">Feb 2019 – Mar 2021 &nbsp;·&nbsp; Singapore</span>
            </div>
            <div className="role-position">Head of Production &amp; Editorial (APAC)</div>
            <div className="role-context">
              Reported directly to the CEO. Managed an APAC P&amp;L of ~$1.5M, hiring 4 key regional staff
              to build a high-performing team of 8.
            </div>
            <ul className="role-achievements">
              <li>
                Strengthened B2B partnerships with <strong>Digital Realty, Equinix, and Keppel</strong>,
                securing renewed sponsorships and expanding APAC market share.
              </li>
              <li>
                Spearheaded the pivot to digital-first models during the pandemic, delivering{' '}
                <strong>300%+ growth in web traffic</strong> through regional virtual summits.
              </li>
            </ul>
          </div>

          <div className="role">
            <div className="role-header">
              <span className="role-company">ComplyAdvantage</span>
              <span className="role-meta">May 2018 – Feb 2019 &nbsp;·&nbsp; London</span>
            </div>
            <div className="role-position">Marketing Executive (EMEA)</div>
            <ul className="role-achievements">
              <li>
                Designed a unified global social strategy for this RegTech SaaS scale-up, introducing
                company-wide social selling enablement across LinkedIn and Twitter.
              </li>
            </ul>
          </div>
        </div>

        {/* ── Consultancy ── */}
        <div className="section">
          <div className="section-title">Consultancy</div>
          <div className="role">
            <div className="role-header">
              <span className="role-company">Strait Up Growth</span>
              <span className="role-meta">2026 – Present &nbsp;·&nbsp; Singapore</span>
            </div>
            <div className="role-position">Founder</div>
            <div className="role-context">
              Boutique consultancy run alongside the NEXT.io role. Embedded operator model serving lean teams
              across APAC and EMEA: fractional commercial leadership, AI fluency and workflow efficiency, and
              GTM architecture for new ICPs and cross-border moves.
            </div>
            <ul className="role-achievements">
              <li>
                Delivered a <strong>30% operational efficiency uplift within 4 months</strong> for COL Web Pte Ltd.
                Engagement portfolio spans iGaming, SaaS, Tech, and Media.
              </li>
            </ul>
          </div>
        </div>

        {/* ── Tech Stack ── */}
        <div className="section">
          <div className="section-title">Technical Skills</div>
          <div className="skills-container">
            <div className="skill-category">
              <span className="skill-category-label">CRM &amp; Revenue Ops:</span>
              <span className="skill-items">HubSpot (Advanced), Salesforce, Pipeline Architecture, Forecasting Models</span>
            </div>
            <div className="skill-category">
              <span className="skill-category-label">Agentic AI Engineering:</span>
              <span className="skill-items">Claude Code, MCP integrations, multi-agent design, evals, GitHub Actions, Node.js, React</span>
            </div>
            <div className="skill-category">
              <span className="skill-category-label">No-Code &amp; Automation:</span>
              <span className="skill-items">Make.com, Softr, Airtable, Monday.com</span>
            </div>
            <div className="skill-category">
              <span className="skill-category-label">AI &amp; Intelligence:</span>
              <span className="skill-items">Claude, Gemini, ChatGPT, Prompt Engineering</span>
            </div>
          </div>
        </div>

        {/* ── Education ── */}
        <div className="section">
          <div className="section-title">Education</div>
          <div className="education-item">
            <strong>University of Sheffield</strong> &nbsp;·&nbsp; Master of Journalism &nbsp;·&nbsp; 2018
          </div>
        </div>

        {/* ── Additional Info ── */}
        <div className="section">
          <div className="section-title">Additional Information</div>
          <ul className="additional-list">
            <li>
              <span className="label">Singapore Integration: </span>
              Living in Singapore, with two earlier Singapore-based roles, and eligible under the MOM COMPASS framework.
              Built a deep professional network across APAC's tech, SaaS, and digital media ecosystems.
            </li>
            <li>
              <span className="label">Efficiency Architect (Tech Stack): </span>
              Built complete commercial workflows replacing developer bottlenecks using Softr, Airtable, and
              Make.com. Expert in aligning HubSpot with Monday.com through clean, scalable data models.
              Advanced practitioner of Claude and Gemini for live market intelligence and P&amp;L strategy.
            </li>
            <li>
              <span className="label">Production AI Systems: </span>
              Personally designed, built, and runs 10+ AI systems and tools at NEXT.io with Claude Code: 1,300+
              shipped updates and 10,000+ automated runs to date (GitHub, December 2026). They cover outreach,
              daily decision briefs, CRM cleaning, market intelligence, event launch tracking, and content.
            </li>
          </ul>
        </div>

        {/* ── Footer link ── */}
        <div
          id="pdf-interactive-link"
          style={{
            marginTop: '20px',
            paddingTop: '14px',
            borderTop: '1px solid #e1e7ef',
            textAlign: 'center',
            fontSize: '9.5pt',
            color: '#666',
            pageBreakInside: 'avoid',
          }}
        >
          <span style={{ display: 'block', marginBottom: '3px', color: '#7A2535', fontWeight: 600 }}>
            Interactive Digital CV
          </span>
          <a
            href="https://stuatnext.github.io/stuart-crowley-cv/"
            style={{ color: '#7A2535', textDecoration: 'none' }}
          >
            https://stuatnext.github.io/stuart-crowley-cv/
          </a>
        </div>

      </div>
    </div>
  );
}
