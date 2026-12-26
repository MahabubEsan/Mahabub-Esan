/* ==========================================================================
   MAHABUB ESAN — FREE GROWTH, MARKETING, LEADS & SOCIAL MEDIA TOOLS ENGINE
   Powers Hero Quick-Tools Terminal (index.html) & 8-Tool Suite (tools.html)
   ========================================================================== */

(function () {
  // Utility: Copy to clipboard with temporary feedback
  function copyText(text, btn) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Copied ✓';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1600);
    }).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      }
    });
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatUSD(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  // =========================================================================
  // PART 1: HERO INTERACTIVE QUICK-TOOLS TERMINAL (index.html)
  // =========================================================================
  function initHeroToolsTerminal() {
    const tabsEl = document.getElementById('hero-tools-tabs');
    const bodyEl = document.getElementById('hero-tools-body');
    if (!tabsEl || !bodyEl) return;

    const tabs = [
      { id: 'roi', label: 'Lead & ROI' },
      { id: 'serp', label: 'Google SERP' },
      { id: 'social', label: 'Social Hook' },
      { id: 'utm', label: 'UTM Builder' }
    ];

    tabsEl.innerHTML = tabs
      .map(
        (t, idx) =>
          `<button type="button" class="terminal-tab ${idx === 0 ? 'active' : ''}" data-tool="${t.id}">${t.label}</button>`
      )
      .join('');

    function renderHeroTool(toolId) {
      if (toolId === 'roi') {
        bodyEl.innerHTML = `
          <div class="fade-in">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <div>
                <div class="mono" style="font-size:0.7rem; color:var(--primary-light); text-transform:uppercase;">Live Pipeline Estimator</div>
                <h3 style="font-size:1.12rem; margin-top:2px;">SEO &amp; Lead Revenue Calculator</h3>
              </div>
              <span class="terminal-badge">Free Tool</span>
            </div>

            <div class="tool-mini-grid">
              <div>
                <label class="tool-lbl">Monthly Traffic</label>
                <input type="number" id="h-roi-traffic" class="tool-input" value="10000" min="100" step="500">
              </div>
              <div>
                <label class="tool-lbl">Lead CVR (%)</label>
                <input type="number" id="h-roi-cvr" class="tool-input" value="3.0" min="0.1" max="50" step="0.1">
              </div>
              <div>
                <label class="tool-lbl">Close Rate (%)</label>
                <input type="number" id="h-roi-close" class="tool-input" value="20" min="1" max="100" step="1">
              </div>
              <div>
                <label class="tool-lbl">Avg Deal Value ($)</label>
                <input type="number" id="h-roi-deal" class="tool-input" value="1500" min="10" step="50">
              </div>
            </div>

            <div class="terminal-kpi-grid" style="margin-top:12px; margin-bottom:12px;">
              <div class="terminal-kpi">
                <div class="terminal-kpi-num up" id="h-roi-leads">300</div>
                <div class="terminal-kpi-lbl">Monthly Qualified Leads</div>
              </div>
              <div class="terminal-kpi">
                <div class="terminal-kpi-num gold" id="h-roi-rev">$90,000</div>
                <div class="terminal-kpi-lbl">Est. Monthly Pipeline</div>
              </div>
              <div class="terminal-kpi">
                <div class="terminal-kpi-num" id="h-roi-clients">60</div>
                <div class="terminal-kpi-lbl">New Customers / Mo</div>
              </div>
              <div class="terminal-kpi">
                <div class="terminal-kpi-num up" id="h-roi-annual">$1,080,000</div>
                <div class="terminal-kpi-lbl">Annual Organic Impact</div>
              </div>
            </div>

            <div class="terminal-footer">
              <span class="mono" style="font-size:0.72rem; color:var(--text-dark);">Instant client-side calculator</span>
              <a href="tools.html#roi-calculator" class="btn btn-ghost btn-sm">Open All 8 Tools →</a>
            </div>
          </div>
        `;

        const calc = () => {
          const traffic = parseFloat(document.getElementById('h-roi-traffic').value) || 0;
          const cvr = (parseFloat(document.getElementById('h-roi-cvr').value) || 0) / 100;
          const close = (parseFloat(document.getElementById('h-roi-close').value) || 0) / 100;
          const deal = parseFloat(document.getElementById('h-roi-deal').value) || 0;
          const leads = Math.round(traffic * cvr);
          const clients = Math.round(leads * close);
          const rev = clients * deal;
          document.getElementById('h-roi-leads').textContent = leads.toLocaleString('en-US');
          document.getElementById('h-roi-clients').textContent = clients.toLocaleString('en-US');
          document.getElementById('h-roi-rev').textContent = formatUSD(rev);
          document.getElementById('h-roi-annual').textContent = formatUSD(rev * 12);
        };
        ['h-roi-traffic', 'h-roi-cvr', 'h-roi-close', 'h-roi-deal'].forEach((id) => {
          document.getElementById(id).addEventListener('input', calc);
        });
        calc();
      } else if (toolId === 'serp') {
        bodyEl.innerHTML = `
          <div class="fade-in">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <div>
                <div class="mono" style="font-size:0.7rem; color:var(--accent-blue); text-transform:uppercase;">Live Google Snippet Checker</div>
                <h3 style="font-size:1.12rem; margin-top:2px;">SERP Title &amp; Meta Preview</h3>
              </div>
              <span class="terminal-badge">SEO Tool</span>
            </div>

            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
              <div>
                <div style="display:flex; justify-content:space-between;"><label class="tool-lbl">SEO Title</label><span id="h-serp-tlen" class="mono" style="font-size:0.7rem; color:var(--secondary-light);">54 / 60</span></div>
                <input type="text" id="h-serp-title" class="tool-input" value="Technical SEO & GEO Growth Services | Your Brand">
              </div>
              <div>
                <div style="display:flex; justify-content:space-between;"><label class="tool-lbl">Meta Description</label><span id="h-serp-dlen" class="mono" style="font-size:0.7rem; color:var(--secondary-light);">142 / 160</span></div>
                <textarea id="h-serp-desc" class="tool-input" rows="2">Scale qualified organic leads and Google AI Overview citations with technical SEO, Core Web Vitals optimization, and high-intent content funnels.</textarea>
              </div>
            </div>

            <div class="serp-preview-box">
              <div class="serp-url">https://yourbrand.com › growth-seo</div>
              <div class="serp-title" id="h-serp-out-title">Technical SEO &amp; GEO Growth Services | Your Brand</div>
              <div class="serp-desc" id="h-serp-out-desc">Scale qualified organic leads and Google AI Overview citations with technical SEO, Core Web Vitals optimization, and high-intent content funnels.</div>
            </div>

            <div class="terminal-footer" style="margin-top:12px;">
              <span id="h-serp-status" class="mono" style="font-size:0.72rem; color:var(--secondary-light);">✓ Optimal snippet length</span>
              <a href="tools.html#serp-preview" class="btn btn-ghost btn-sm">Full SERP Tool →</a>
            </div>
          </div>
        `;

        const updateSerp = () => {
          const t = document.getElementById('h-serp-title').value;
          const d = document.getElementById('h-serp-desc').value;
          const tLen = t.length;
          const dLen = d.length;
          const tBadge = document.getElementById('h-serp-tlen');
          const dBadge = document.getElementById('h-serp-dlen');
          tBadge.textContent = `${tLen} / 60`;
          dBadge.textContent = `${dLen} / 160`;
          tBadge.style.color = tLen > 60 ? '#C24115' : tLen < 30 ? '#B45309' : 'var(--secondary)';
          dBadge.style.color = dLen > 160 ? '#C24115' : dLen < 110 ? '#B45309' : 'var(--secondary)';

          document.getElementById('h-serp-out-title').textContent = tLen > 60 ? t.slice(0, 58) + '...' : (t || 'Page Title Preview');
          document.getElementById('h-serp-out-desc').textContent = dLen > 160 ? d.slice(0, 157) + '...' : (d || 'Meta description preview appears here.');
          const status = document.getElementById('h-serp-status');
          if (tLen > 60 || dLen > 160) {
            status.textContent = '⚠ Risk of Google truncation';
            status.style.color = '#C24115';
          } else {
            status.textContent = '✓ Optimal length — zero truncation';
            status.style.color = 'var(--secondary)';
          }
        };
        document.getElementById('h-serp-title').addEventListener('input', updateSerp);
        document.getElementById('h-serp-desc').addEventListener('input', updateSerp);
        updateSerp();
      } else if (toolId === 'social') {
        bodyEl.innerHTML = `
          <div class="fade-in">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <div>
                <div class="mono" style="font-size:0.7rem; color:var(--secondary-light); text-transform:uppercase;">Social Media Reach Checker</div>
                <h3 style="font-size:1.12rem; margin-top:2px;">X &amp; LinkedIn Hook Analyzer</h3>
              </div>
              <select id="h-soc-plat" class="tool-input" style="width:auto; padding:5px 10px; font-size:0.75rem;">
                <option value="x">X / Twitter (15–40w)</option>
                <option value="linkedin">LinkedIn (150–250w)</option>
                <option value="reddit">Reddit (250–500w)</option>
              </select>
            </div>

            <textarea id="h-soc-text" class="tool-input" rows="4" placeholder="Paste your social post draft...">Most SaaS sites chase KD 60+ keywords and wait 12 months for zero leads.

We targeted 100+ uncontested commercial long-tails instead.
Result: 0 → 4,040 monthly clicks & 135+ free trials.

Full breakdown in the reply ↓</textarea>

            <div class="terminal-kpi-grid" style="margin-top:10px; margin-bottom:10px;">
              <div class="terminal-kpi" style="padding:10px 12px;">
                <div class="terminal-kpi-num gold" id="h-soc-words">34 words</div>
                <div class="terminal-kpi-lbl" id="h-soc-range">Target: 15–40 words</div>
              </div>
              <div class="terminal-kpi" style="padding:10px 12px;">
                <div class="terminal-kpi-num up" id="h-soc-link">No External Link</div>
                <div class="terminal-kpi-lbl" id="h-soc-link-note">Protected from reach penalty</div>
              </div>
            </div>

            <div class="terminal-footer">
              <span id="h-soc-tip" class="mono" style="font-size:0.72rem; color:var(--secondary-light);">✓ High-contrast punchy hook</span>
              <a href="tools.html#social-optimizer" class="btn btn-ghost btn-sm">Full Social Suite →</a>
            </div>
          </div>
        `;

        const checkSocial = () => {
          const plat = document.getElementById('h-soc-plat').value;
          const text = document.getElementById('h-soc-text').value;
          const words = text.trim() ? text.trim().split(/\s+/).length : 0;
          const hasLink = /(https?:\/\/|www\.)/i.test(text);
          const limits = { x: [15, 40], linkedin: [120, 250], reddit: [200, 500] };
          const [minW, maxW] = limits[plat];

          const wEl = document.getElementById('h-soc-words');
          wEl.textContent = `${words} words`;
          wEl.style.color = words >= minW && words <= maxW ? 'var(--secondary-light)' : '#FBBF24';
          document.getElementById('h-soc-range').textContent = `Target: ${minW}–${maxW} words`;

          const linkEl = document.getElementById('h-soc-link');
          const linkNote = document.getElementById('h-soc-link-note');
          if (hasLink) {
            linkEl.textContent = 'Link Detected ⚠';
            linkEl.style.color = '#FB7185';
            linkNote.textContent = 'Move URL to 1st reply (2.5x–4x reach)';
          } else {
            linkEl.textContent = 'Clean Copy ✓';
            linkEl.style.color = 'var(--secondary-light)';
            linkNote.textContent = 'Use Link-in-Reply for max reach';
          }
          const tip = document.getElementById('h-soc-tip');
          tip.textContent = hasLink
            ? '⚠ External URL may throttle organic impressions'
            : words >= minW && words <= maxW
            ? '✓ Optimal platform rhythm & hook length'
            : `Tip: Aim for ${minW}–${maxW} words on ${plat.toUpperCase()}`;
          tip.style.color = hasLink ? '#FB7185' : 'var(--secondary-light)';
        };
        document.getElementById('h-soc-text').addEventListener('input', checkSocial);
        document.getElementById('h-soc-plat').addEventListener('change', checkSocial);
        checkSocial();
      } else if (toolId === 'utm') {
        bodyEl.innerHTML = `
          <div class="fade-in">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <div>
                <div class="mono" style="font-size:0.7rem; color:var(--primary-light); text-transform:uppercase;">Attribution Tracking Tool</div>
                <h3 style="font-size:1.12rem; margin-top:2px;">Instant UTM Link Builder</h3>
              </div>
              <span class="terminal-badge">GA4 Ready</span>
            </div>

            <div class="tool-mini-grid">
              <div style="grid-column: span 2;">
                <label class="tool-lbl">Destination URL</label>
                <input type="url" id="h-utm-url" class="tool-input" value="https://yourbrand.com/offer">
              </div>
              <div>
                <label class="tool-lbl">Source (utm_source)</label>
                <input type="text" id="h-utm-src" class="tool-input" value="linkedin">
              </div>
              <div>
                <label class="tool-lbl">Medium (utm_medium)</label>
                <input type="text" id="h-utm-med" class="tool-input" value="organic_social">
              </div>
              <div style="grid-column: span 2;">
                <label class="tool-lbl">Campaign (utm_campaign)</label>
                <input type="text" id="h-utm-camp" class="tool-input" value="q2_lead_magnet">
              </div>
            </div>

            <div class="utm-output-box" id="h-utm-out" style="margin-top:10px;"></div>

            <div class="terminal-footer" style="margin-top:10px;">
              <button type="button" id="h-utm-copy" class="btn btn-primary btn-sm">Copy Tracking URL</button>
              <a href="tools.html#utm-builder" class="btn btn-ghost btn-sm">All 8 Tools →</a>
            </div>
          </div>
        `;

        const buildUtm = () => {
          let base = document.getElementById('h-utm-url').value.trim() || 'https://yourbrand.com';
          if (!/^https?:\/\//i.test(base)) base = 'https://' + base;
          const src = document.getElementById('h-utm-src').value.trim();
          const med = document.getElementById('h-utm-med').value.trim();
          const camp = document.getElementById('h-utm-camp').value.trim();
          try {
            const u = new URL(base);
            if (src) u.searchParams.set('utm_source', src);
            if (med) u.searchParams.set('utm_medium', med);
            if (camp) u.searchParams.set('utm_campaign', camp);
            document.getElementById('h-utm-out').textContent = u.toString();
          } catch {
            document.getElementById('h-utm-out').textContent = 'Enter a valid URL (e.g., https://yourbrand.com)';
          }
        };
        ['h-utm-url', 'h-utm-src', 'h-utm-med', 'h-utm-camp'].forEach((id) => {
          document.getElementById(id).addEventListener('input', buildUtm);
        });
        document.getElementById('h-utm-copy').addEventListener('click', (e) => {
          copyText(document.getElementById('h-utm-out').textContent, e.currentTarget);
        });
        buildUtm();
      }
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.terminal-tab');
      if (!btn) return;
      tabsEl.querySelectorAll('.terminal-tab').forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      renderHeroTool(btn.getAttribute('data-tool'));
    });

    renderHeroTool('roi');
  }

  // =========================================================================
  // PART 2: FULL 8-TOOL INTERACTIVE SUITE ON tools.html
  // =========================================================================
  function initFullToolsHub() {
    if (!document.getElementById('tools-hub-page')) return;

    // Category filter for tools cards
    const filterBtns = document.querySelectorAll('.tools-filter-btn');
    const toolCards = document.querySelectorAll('.tool-panel');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        toolCards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          card.style.display = cat === 'all' || cats.includes(cat) ? 'block' : 'none';
        });
      });
    });

    // --- TOOL 1: SEO ROI & LEAD PIPELINE CALCULATOR ---
    const calcRoi = () => {
      const impr = parseFloat(document.getElementById('t1-impr')?.value) || 0;
      const ctr = (parseFloat(document.getElementById('t1-ctr')?.value) || 0) / 100;
      const cvr = (parseFloat(document.getElementById('t1-cvr')?.value) || 0) / 100;
      const close = (parseFloat(document.getElementById('t1-close')?.value) || 0) / 100;
      const deal = parseFloat(document.getElementById('t1-deal')?.value) || 0;
      const cpc = parseFloat(document.getElementById('t1-cpc')?.value) || 0;

      const clicks = Math.round(impr * ctr);
      const leads = Math.round(clicks * cvr);
      const customers = Math.round(leads * close);
      const monthlyRev = customers * deal;
      const paidVal = clicks * cpc;

      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('t1-out-clicks', clicks.toLocaleString('en-US'));
      set('t1-out-leads', leads.toLocaleString('en-US'));
      set('t1-out-customers', customers.toLocaleString('en-US'));
      set('t1-out-monthly', formatUSD(monthlyRev));
      set('t1-out-annual', formatUSD(monthlyRev * 12));
      set('t1-out-paid', formatUSD(paidVal) + '/mo');
    };
    ['t1-impr', 't1-ctr', 't1-cvr', 't1-close', 't1-deal', 't1-cpc'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calcRoi);
    });
    calcRoi();

    // --- TOOL 2: GOOGLE SERP & META PIXEL PREVIEWER ---
    const updateFullSerp = () => {
      const title = document.getElementById('t2-title')?.value || '';
      const url = document.getElementById('t2-url')?.value || 'https://yourcompany.com/services';
      const desc = document.getElementById('t2-desc')?.value || '';
      const mode = document.getElementById('t2-mode')?.value || 'desktop';

      const tPx = Math.round(title.length * 9.5);
      const dPx = Math.round(desc.length * 5.9);
      const tMax = mode === 'mobile' ? 55 : 60;
      const dMax = mode === 'mobile' ? 120 : 160;

      const tCount = document.getElementById('t2-tcount');
      const dCount = document.getElementById('t2-dcount');
      if (tCount) {
        tCount.textContent = `${title.length} chars (~${tPx}px / max ${tMax} chars)`;
        tCount.style.color = title.length > tMax ? '#FB7185' : title.length < 30 ? '#FBBF24' : 'var(--secondary-light)';
      }
      if (dCount) {
        dCount.textContent = `${desc.length} chars (~${dPx}px / max ${dMax} chars)`;
        dCount.style.color = desc.length > dMax ? '#FB7185' : desc.length < 100 ? '#FBBF24' : 'var(--secondary-light)';
      }

      const box = document.getElementById('t2-preview-box');
      if (box) box.style.maxWidth = mode === 'mobile' ? '375px' : '640px';

      let cleanBreadcrumb = url;
      try {
        const u = new URL(url.startsWith('http') ? url : 'https://' + url);
        cleanBreadcrumb = u.origin + u.pathname.replace(/\//g, ' › ').replace(/ › $/, '');
      } catch {}

      document.getElementById('t2-out-url').textContent = cleanBreadcrumb;
      document.getElementById('t2-out-title').textContent =
        title.length > tMax ? title.slice(0, tMax - 2) + '...' : (title || 'Your SEO Title Tag');
      document.getElementById('t2-out-desc').textContent =
        desc.length > dMax ? desc.slice(0, dMax - 3) + '...' : (desc || 'Your compelling meta description appears here.');
    };
    ['t2-title', 't2-url', 't2-desc', 't2-mode'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateFullSerp);
      document.getElementById(id)?.addEventListener('change', updateFullSerp);
    });
    updateFullSerp();

    // --- TOOL 3: SOCIAL MEDIA HOOK & POST OPTIMIZER ---
    const updateSocialTool = () => {
      const plat = document.getElementById('t3-plat')?.value || 'linkedin';
      const text = document.getElementById('t3-text')?.value || '';
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const chars = text.length;
      const lines = text.split('\n');
      const hasLink = /(https?:\/\/|www\.)/i.test(text);
      const hasNumbers = /\d+%|\$\d+|\d+x|\d+K|\d+M/i.test(text);
      const hasQuestion = /\?/.test(text);

      const specs = {
        x: { minW: 15, maxW: 40, maxC: 280, name: 'X / Twitter' },
        linkedin: { minW: 120, maxW: 250, maxC: 3000, name: 'LinkedIn' },
        reddit: { minW: 200, maxW: 500, maxC: 10000, name: 'Reddit' },
        facebook: { minW: 5, maxW: 25, maxC: 500, name: 'Facebook' }
      }[plat];

      document.getElementById('t3-out-words').textContent = `${words} words`;
      document.getElementById('t3-out-chars').textContent = `${chars} / ${specs.maxC} chars`;

      let score = 40;
      const tips = [];
      if (words >= specs.minW && words <= specs.maxW) {
        score += 25;
        tips.push(`<span style="color:var(--secondary-light);">✓ Optimal ${specs.name} length (${specs.minW}–${specs.maxW} words).</span>`);
      } else {
        tips.push(`<span style="color:#FBBF24;">⚠ Aim for ${specs.minW}–${specs.maxW} words on ${specs.name} (currently ${words}).</span>`);
      }
      if (!hasLink) {
        score += 20;
        tips.push(`<span style="color:var(--secondary-light);">✓ Link-in-Reply safe — no external URL throttling organic reach.</span>`);
      } else {
        score -= 10;
        tips.push(`<span style="color:#FB7185;">⚠ External link detected! Move URL to the first reply to gain 2.5x–4x more organic reach.</span>`);
      }
      if (hasNumbers) {
        score += 10;
        tips.push(`<span style="color:var(--secondary-light);">✓ Strong anchoring statistic detected (boosts thumb-stop CTR).</span>`);
      } else {
        tips.push(`<span style="color:var(--text-muted);">• Add a concrete number or % metric in line 1 to leverage the Anchoring Effect.</span>`);
      }
      if (hasQuestion) {
        score += 5;
        tips.push(`<span style="color:var(--secondary-light);">✓ Engagement trigger question included.</span>`);
      }

      document.getElementById('t3-out-score').textContent = `${Math.max(10, Math.min(100, score))}/100`;
      document.getElementById('t3-out-tips').innerHTML = tips.map((t) => `<div style="margin-bottom:6px;">${t}</div>`).join('');

      const foldPreview = document.getElementById('t3-fold-preview');
      if (foldPreview) {
        const previewLines = lines.slice(0, 3).join('\n');
        const truncated = lines.length > 3 || text.length > 210;
        foldPreview.innerHTML = `<div style="white-space:pre-line; color:var(--text-main); font-size:0.88rem;">${escapeHTML(previewLines.slice(0, 210))}${truncated ? '<span style="color:var(--text-dark);"> ...see more</span>' : ''}</div>`;
      }
    };
    ['t3-plat', 't3-text'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateSocialTool);
      document.getElementById(id)?.addEventListener('change', updateSocialTool);
    });
    updateSocialTool();

    // --- TOOL 4: UTM CAMPAIGN LINK BUILDER ---
    const updateUtmTool = () => {
      let base = document.getElementById('t4-url')?.value.trim() || '';
      const src = document.getElementById('t4-src')?.value.trim();
      const med = document.getElementById('t4-med')?.value.trim();
      const camp = document.getElementById('t4-camp')?.value.trim();
      const term = document.getElementById('t4-term')?.value.trim();
      const cont = document.getElementById('t4-cont')?.value.trim();
      const out = document.getElementById('t4-out');
      if (!out) return;
      if (!base) { out.textContent = 'Enter a destination URL above...'; return; }
      if (!/^https?:\/\//i.test(base)) base = 'https://' + base;
      try {
        const u = new URL(base);
        if (src) u.searchParams.set('utm_source', src);
        if (med) u.searchParams.set('utm_medium', med);
        if (camp) u.searchParams.set('utm_campaign', camp);
        if (term) u.searchParams.set('utm_term', term);
        if (cont) u.searchParams.set('utm_content', cont);
        out.textContent = u.toString();
      } catch {
        out.textContent = 'Invalid URL format. Include domain e.g. https://example.com';
      }
    };
    ['t4-url', 't4-src', 't4-med', 't4-camp', 't4-term', 't4-cont'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateUtmTool);
    });
    document.querySelectorAll('.utm-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('t4-src').value = btn.getAttribute('data-src');
        document.getElementById('t4-med').value = btn.getAttribute('data-med');
        document.getElementById('t4-camp').value = btn.getAttribute('data-camp');
        updateUtmTool();
      });
    });
    document.getElementById('t4-copy')?.addEventListener('click', (e) => {
      copyText(document.getElementById('t4-out')?.textContent, e.currentTarget);
    });
    updateUtmTool();

    // --- TOOL 5: JSON-LD SCHEMA GENERATOR (SEO & GEO) ---
    const updateSchema = () => {
      const type = document.getElementById('t5-type')?.value || 'faq';
      const name = document.getElementById('t5-name')?.value.trim() || 'Your Brand Name';
      const url = document.getElementById('t5-url')?.value.trim() || 'https://yourbrand.com';
      const desc = document.getElementById('t5-desc')?.value.trim() || 'Authoritative description of your product, service, or answer.';
      const extra = document.getElementById('t5-extra')?.value.trim() || 'How does our service generate ROI?';

      let obj;
      if (type === 'faq') {
        obj = {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: extra,
              acceptedAnswer: { '@type': 'Answer', text: desc }
            }
          ]
        };
      } else if (type === 'article') {
        obj = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: extra,
          description: desc,
          author: { '@type': 'Person', name },
          publisher: { '@type': 'Organization', name, url },
          datePublished: new Date().toISOString().split('T')[0]
        };
      } else if (type === 'local') {
        obj = {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name,
          url,
          description: desc,
          areaServed: extra
        };
      } else {
        obj = {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name,
          url,
          description: desc,
          sameAs: [extra]
        };
      }

      const code = `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n</script>`;
      const out = document.getElementById('t5-out');
      if (out) out.textContent = code;
    };
    ['t5-type', 't5-name', 't5-url', 't5-desc', 't5-extra'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateSchema);
      document.getElementById(id)?.addEventListener('change', updateSchema);
    });
    document.getElementById('t5-copy')?.addEventListener('click', (e) => {
      copyText(document.getElementById('t5-out')?.textContent, e.currentTarget);
    });
    updateSchema();

    // --- TOOL 6: CAC, LTV & ROAS FUNNEL CALCULATOR ---
    const calcCac = () => {
      const spend = parseFloat(document.getElementById('t6-spend')?.value) || 0;
      const leads = parseFloat(document.getElementById('t6-leads')?.value) || 1;
      const close = (parseFloat(document.getElementById('t6-close')?.value) || 0) / 100;
      const ltv = parseFloat(document.getElementById('t6-ltv')?.value) || 0;

      const customers = Math.max(0.01, leads * close);
      const cpl = spend / Math.max(1, leads);
      const cac = spend / customers;
      const ratio = cac > 0 ? ltv / cac : 0;
      const roas = spend > 0 ? (customers * ltv) / spend : 0;

      document.getElementById('t6-out-cpl').textContent = formatUSD(cpl);
      document.getElementById('t6-out-cac').textContent = formatUSD(cac);
      document.getElementById('t6-out-ratio').textContent = ratio.toFixed(1) + 'x';
      document.getElementById('t6-out-roas').textContent = roas.toFixed(2) + 'x';

      const grade = document.getElementById('t6-out-grade');
      if (ratio >= 3) {
        grade.textContent = 'Healthy Unit Economics (3:1+ Benchmark)';
        grade.style.color = 'var(--secondary-light)';
      } else if (ratio >= 1.5) {
        grade.textContent = 'Moderate — Reduce CAC with Organic SEO/GEO';
        grade.style.color = '#FBBF24';
      } else {
        grade.textContent = 'Unsustainable Paid CAC — Shift to Organic Funnels';
        grade.style.color = '#FB7185';
      }
    };
    ['t6-spend', 't6-leads', 't6-close', 't6-ltv'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calcCac);
    });
    calcCac();

    // --- TOOL 7: CONTENT SEO & GEO READINESS ANALYZER ---
    const analyzeContent = () => {
      const kw = (document.getElementById('t7-kw')?.value || '').trim().toLowerCase();
      const body = document.getElementById('t7-body')?.value || '';
      const wordsArr = body.trim() ? body.trim().split(/\s+/) : [];
      const words = wordsArr.length;
      const readMin = Math.max(1, Math.ceil(words / 200));

      let kwCount = 0;
      if (kw && body) {
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const matches = body.toLowerCase().match(new RegExp(escaped, 'g'));
        kwCount = matches ? matches.length : 0;
      }
      const kwWords = kw ? kw.split(/\s+/).length : 1;
      const density = words > 0 ? ((kwCount * kwWords) / words) * 100 : 0;

      const hasHeading = /^#{1,3}\s+/m.test(body) || /\n[A-Z][^\n]{5,60}\n/.test(body);
      const hasFaq = /\?/.test(body);
      const hasList = /^[-*•\d+.]\s+/m.test(body);
      const hasData = /\d+%|\$\d+|\d+x/.test(body);

      let geoScore = 20;
      if (words >= 300) geoScore += 20;
      if (hasHeading) geoScore += 15;
      if (hasFaq) geoScore += 15;
      if (hasList) geoScore += 15;
      if (hasData) geoScore += 15;

      document.getElementById('t7-out-words').textContent = words.toLocaleString('en-US');
      document.getElementById('t7-out-read').textContent = `${readMin} min`;
      document.getElementById('t7-out-density').textContent = `${density.toFixed(1)}% (${kwCount}x)`;
      document.getElementById('t7-out-geo').textContent = `${Math.min(100, geoScore)}/100`;

      const checklist = [
        { ok: words >= 300, text: 'Substantive depth (300+ words recommended for ranking & AI context)' },
        { ok: density >= 0.6 && density <= 2.5, text: 'Natural keyword density (ideal 0.8% – 2.2%, zero stuffing)' },
        { ok: hasHeading, text: 'Clear heading structure (H2/H3 markdown or section breaks)' },
        { ok: hasFaq, text: 'Direct question-and-answer phrasing (critical for AI Overviews & Perplexity)' },
        { ok: hasList && hasData, text: 'Scannable bullet lists + concrete data/statistics for LLM citations' }
      ];
      document.getElementById('t7-out-checks').innerHTML = checklist
        .map(
          (c) =>
            `<div style="font-size:0.84rem; margin-bottom:5px; color:${c.ok ? 'var(--secondary-light)' : 'var(--text-muted)'};">${c.ok ? '✓' : '○'} ${c.text}</div>`
        )
        .join('');
    };
    ['t7-kw', 't7-body'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', analyzeContent);
    });
    analyzeContent();

    // --- TOOL 8: HIGH-CONVERTING HOOK & HEADLINE GENERATOR ---
    const generateHooks = () => {
      const topic = document.getElementById('t8-topic')?.value.trim() || 'Technical SEO & GEO';
      const audience = document.getElementById('t8-aud')?.value.trim() || 'SaaS Founders';
      const outcome = document.getElementById('t8-outcome')?.value.trim() || '3x qualified organic leads';

      const items = [
        { type: 'SEO Title', text: `${topic} for ${audience}: How to Drive ${outcome} in 2026` },
        { type: 'LinkedIn Hook', text: `Most ${audience} treat ${topic} like a vanity checklist.\n\nHere's the exact 4-step system we used to unlock ${outcome} without increasing ad spend ↓` },
        { type: 'X / Twitter Opener', text: `Unpopular opinion for ${audience}: You don't need more paid ads. Fix your ${topic} foundation first and compound ${outcome}. Here's the playbook:` },
        { type: 'Lead Magnet CTA', text: `Free 15-Min ${topic} Teardown: Discover the exact gaps costing ${audience} ${outcome} every month.` }
      ];

      const container = document.getElementById('t8-results');
      if (!container) return;
      container.innerHTML = items
        .map(
          (item, i) => `
          <div style="background:#FAF6F0; border:1px solid var(--border-light); border-radius:var(--radius-sm); padding:12px 14px; display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
            <div>
              <span class="tag tag-gold" style="margin-bottom:6px;">${item.type}</span>
              <div style="font-size:0.88rem; color:var(--text-main); white-space:pre-line; line-height:1.55;">${escapeHTML(item.text)}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm hook-copy-btn" data-idx="${i}" style="flex-shrink:0;">Copy</button>
          </div>
        `
        )
        .join('');

      container.querySelectorAll('.hook-copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-idx'), 10);
          copyText(items[idx].text, btn);
        });
      });
    };
    document.getElementById('t8-gen-btn')?.addEventListener('click', generateHooks);
    ['t8-topic', 't8-aud', 't8-outcome'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', generateHooks);
    });
    generateHooks();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroToolsTerminal();
    initFullToolsHub();
  });
})();
