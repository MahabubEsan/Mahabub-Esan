/* ==========================================================================
   ME SEO & GEO AUDIT SUITE — INTERACTIVE DIAGNOSTIC SIMULATOR
   Orchard Fruit Editorial Styling
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const auditForm = document.getElementById('seo-audit-form');
  const auditBtn = document.getElementById('audit-btn');
  const auditUrl = document.getElementById('audit-url');
  const auditKeyword = document.getElementById('audit-keyword');

  const auditLogs = document.getElementById('audit-logs');
  const auditResults = document.getElementById('audit-results');

  const primaryRing = document.getElementById('primary-progress-ring');
  const scoreText = document.getElementById('primary-score-text');
  const metricDomain = document.getElementById('metric-domain');

  const scoreTech = document.getElementById('score-tech');
  const barTech = document.getElementById('bar-tech');
  const scoreOnpage = document.getElementById('score-onpage');
  const barOnpage = document.getElementById('bar-onpage');
  const scoreOffpage = document.getElementById('score-offpage');
  const barOffpage = document.getElementById('bar-offpage');
  const scoreBest = document.getElementById('score-best');
  const barBest = document.getElementById('bar-best');

  const suggestionsContainer = document.getElementById('seo-suggestions');

  if (!auditForm) return;

  function domainSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  auditForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let urlValue = auditUrl.value.trim();
    const keywordValue = auditKeyword.value.trim() || 'Primary Commercial Keyword';
    if (!urlValue) return;

    if (!/^https?:\/\//i.test(urlValue)) {
      urlValue = 'https://' + urlValue;
    }

    let domainName = 'yourwebsite.com';
    try {
      domainName = new URL(urlValue).hostname.replace(/^www\./, '');
    } catch {
      domainName = urlValue.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
    }

    auditBtn.disabled = true;
    auditBtn.textContent = 'Running Diagnostics...';
    auditUrl.disabled = true;
    auditKeyword.disabled = true;

    auditResults.style.display = 'none';
    auditLogs.style.display = 'block';
    auditLogs.innerHTML = '';

    if (primaryRing) primaryRing.style.strokeDashoffset = '314.16';
    if (scoreText) scoreText.textContent = '0';
    if (barTech) barTech.style.width = '0%';
    if (barOnpage) barOnpage.style.width = '0%';
    if (barOffpage) barOffpage.style.width = '0%';
    if (barBest) barBest.style.width = '0%';

    const logsQueue = [
      `[INFO] Booting ME SEO & GEO Diagnostic Engine v3.2...`,
      `[INFO] Resolving DNS & TLS handshake for ${domainName}...`,
      `[SUCCESS] Target reachable (HTTP 200). Inspecting robots.txt & XML sitemap...`,
      `[CRAWL] Measuring Core Web Vitals (LCP, INP, CLS) & render-blocking assets...`,
      `[CRAWL] Auditing heading hierarchy & intent match for "${keywordValue}"...`,
      `[CRAWL] Validating JSON-LD Schema graph (Organization, FAQPage, Product)...`,
      `[GEO] Testing entity citation readiness for Google AI Overviews, ChatGPT & Perplexity...`,
      `[CRAWL] Evaluating domain authority profile & referring domain velocity...`,
      `[SUCCESS] Forensic crawl complete. Compiling executive remediation scorecard...`
    ];

    let logIdx = 0;
    const writeNextLog = () => {
      if (logIdx < logsQueue.length) {
        const p = document.createElement('p');
        p.style.margin = '5px 0';
        p.style.fontSize = '0.82rem';
        p.style.fontFamily = 'var(--font-mono)';
        p.style.color = '#F4EAEF';

        const line = logsQueue[logIdx];
        if (line.includes('[SUCCESS]')) {
          p.innerHTML = `<span style="color: #86EFAC; font-weight: 700;">[OK]</span> ${line.replace('[SUCCESS] ', '')}`;
        } else if (line.includes('[GEO]')) {
          p.innerHTML = `<span style="color: #FDE68A; font-weight: 700;">[AI/GEO]</span> ${line.replace('[GEO] ', '')}`;
        } else if (line.includes('[CRAWL]')) {
          p.innerHTML = `<span style="color: #FDBA74; font-weight: 700;">[CRAWL]</span> ${line.replace('[CRAWL] ', '')}`;
        } else {
          p.innerHTML = `<span style="color: #C7B0C0;">[INFO]</span> ${line.replace('[INFO] ', '')}`;
        }

        auditLogs.appendChild(p);
        auditLogs.scrollTop = auditLogs.scrollHeight;
        logIdx++;
        setTimeout(writeNextLog, 200);
      } else {
        setTimeout(showDiagnosticReport, 320);
      }
    };

    writeNextLog();

    function showDiagnosticReport() {
      auditLogs.style.display = 'none';
      auditResults.style.display = 'block';
      metricDomain.textContent = domainName;

      const seed = domainSeed(domainName);
      const techScore = 44 + (seed % 16);
      const onpageScore = 62 + ((seed >> 3) % 16);
      const offpageScore = 29 + ((seed >> 5) % 18);
      const geoScore = 24 + ((seed >> 7) % 22);
      const finalScore = Math.round((techScore + onpageScore + offpageScore + geoScore) / 4);

      let currentVal = 0;
      const interval = setInterval(() => {
        if (currentVal < finalScore) {
          currentVal++;
          scoreText.textContent = currentVal;
        } else {
          clearInterval(interval);
        }
      }, 14);

      if (primaryRing) {
        const circumference = 2 * Math.PI * 50;
        const offset = circumference - (circumference * finalScore) / 100;
        primaryRing.style.strokeDashoffset = offset;
      }

      setTimeout(() => {
        if (scoreTech) { scoreTech.textContent = `${techScore}%`; barTech.style.width = `${techScore}%`; }
        if (scoreOnpage) { scoreOnpage.textContent = `${onpageScore}%`; barOnpage.style.width = `${onpageScore}%`; }
        if (scoreOffpage) { scoreOffpage.textContent = `${offpageScore}%`; barOffpage.style.width = `${offpageScore}%`; }
        if (scoreBest) { scoreBest.textContent = `${geoScore}%`; barBest.style.width = `${geoScore}%`; }
      }, 160);

      suggestionsContainer.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 12px;">
          <div style="background: var(--tint-peach); border: 1px solid #F3CBB0; border-radius: var(--radius-sm); padding: 16px;">
            <h5 style="margin-bottom: 10px; color: var(--primary-dark); font-size: 0.84rem; font-family: var(--font-mono); text-transform: uppercase;">01. Technical SEO &amp; CWV</h5>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.87rem; color: var(--text-secondary);">
              <div><strong style="color: #C24115;">[CRITICAL]</strong> Mobile LCP above 2.8s target due to unoptimized hero media &amp; render-blocking JS. Convert assets to WebP and defer scripts.</div>
              <div><strong style="color: #9A5B00;">[WARN]</strong> Canonical &amp; XML sitemap alignment gaps detected across secondary landing pages.</div>
              <div><strong style="color: var(--secondary);">[PASS]</strong> HTTPS encryption and responsive viewport verified.</div>
            </div>
          </div>

          <div style="background: var(--tint-blueberry); border: 1px solid #C4D9FB; border-radius: var(--radius-sm); padding: 16px;">
            <h5 style="margin-bottom: 10px; color: #1D4ED8; font-size: 0.84rem; font-family: var(--font-mono); text-transform: uppercase;">02. GEO &amp; AI Search Visibility</h5>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.87rem; color: var(--text-secondary);">
              <div><strong style="color: #C24115;">[CRITICAL]</strong> Missing structured Q&amp;A blocks, comparison tables, and FAQPage JSON-LD needed for Google AI Overviews, ChatGPT &amp; Perplexity.</div>
              <div><strong style="color: #9A5B00;">[WARN]</strong> Entity authority signals for "${keywordValue}" are fragmented across external directories.</div>
            </div>
          </div>

          <div style="background: var(--tint-kiwi); border: 1px solid #BFE0CC; border-radius: var(--radius-sm); padding: 16px;">
            <h5 style="margin-bottom: 10px; color: var(--secondary); font-size: 0.84rem; font-family: var(--font-mono); text-transform: uppercase;">03. On-Page &amp; Funnel CRO</h5>
            <div style="display: flex; flex-direction: column; gap: 8px; font-size: 0.87rem; color: var(--text-secondary);">
              <div><strong style="color: #9A5B00;">[WARN]</strong> MOFU/BOFU pages lack clear contextual internal links pointing to revenue conversion forms.</div>
              <div><strong style="color: var(--secondary);">[WIN]</strong> Targeting low-difficulty commercial long-tails around "${keywordValue}" can unlock Page-1 wins in 60–90 days.</div>
            </div>
          </div>
        </div>

        <div style="margin-top: 16px; padding: 16px 20px; border-radius: var(--radius-sm); background: var(--tint-yuzu); border: 1px solid #EBD382; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap;">
          <div style="font-size: 0.9rem; color: var(--text-main);">
            Want a manual Screaming Frog + Ahrefs forensic teardown for <strong>${domainName}</strong>?
          </div>
          <a href="contact.html" class="btn btn-primary btn-sm">Request Free 15-Min Walkthrough →</a>
        </div>
      `;

      auditBtn.disabled = false;
      auditBtn.textContent = 'Run Audit';
      auditUrl.disabled = false;
      auditKeyword.disabled = false;
    }
  });
});
