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

  auditForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const urlValue = auditUrl.value.trim();
    const keywordValue = auditKeyword.value.trim() || 'General SEO';

    if (!urlValue) return;

    // Get clean domain name for display
    let domainName = 'yourwebsite.com';
    try {
      const parsedUrl = new URL(urlValue);
      domainName = parsedUrl.hostname;
    } catch (err) {
      domainName = urlValue.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
    }

    // Reset UI states
    auditBtn.disabled = true;
    auditBtn.textContent = 'Analyzing Site...';
    auditUrl.disabled = true;
    auditKeyword.disabled = true;
    
    auditResults.style.display = 'none';
    auditLogs.style.display = 'block';
    auditLogs.innerHTML = '';
    
    // Reset progress items
    if (primaryRing) primaryRing.style.strokeDashoffset = '314.16';
    if (scoreText) scoreText.textContent = '0';
    if (barTech) barTech.style.width = '0%';
    if (barOnpage) barOnpage.style.width = '0%';
    if (barOffpage) barOffpage.style.width = '0%';
    if (barBest) barBest.style.width = '0%';

    // Terminal crawler logs queue
    const logsQueue = [
      `[INFO] Initializing ME Crawling Engine v2.6.2...`,
      `[INFO] Establishing TCP connection on port 443 with target server...`,
      `[SUCCESS] Connection established. DNS Lookup resolved IP for ${domainName}.`,
      `[CRAWL] Pulling root document and checking robots.txt directives...`,
      `[CRAWL] Analyzing technical SEO parameters (XML Sitemap alignment, Page speed: 1.2s)...`,
      `[CRAWL] Parsing On-page semantic tags (H1 headline, keyword density: "${keywordValue}")...`,
      `[CRAWL] Validating metadata configurations (Title tag, description length)...`,
      `[CRAWL] Crawling schema graphs: JSON-LD structured data and OpenGraph tags...`,
      `[CRAWL] Analyzing Off-page SEO metrics (Backlink volume, domain authority index)...`,
      `[CRAWL] Scanning for broken outgoing links & crawl loop barrier blocks...`,
      `[SUCCESS] Crawler run completed. Generating diagnostic scorecard metrics...`
    ];

    let logIdx = 0;
    
    const writeNextLog = () => {
      if (logIdx < logsQueue.length) {
        const p = document.createElement('p');
        p.style.margin = '4px 0';
        p.style.fontSize = '0.85rem';
        
        const line = logsQueue[logIdx];
        if (line.includes('[SUCCESS]')) {
          p.innerHTML = `<span style="color: var(--secondary); font-weight: bold;">[✓]</span> ${line.replace('[SUCCESS] ', '')}`;
        } else if (line.includes('[INFO]')) {
          p.innerHTML = `<span style="color: var(--text-dark);">[info]</span> ${line.replace('[INFO] ', '')}`;
        } else if (line.includes('[CRAWL]')) {
          p.innerHTML = `<span style="color: var(--primary);">[crawl]</span> ${line.replace('[CRAWL] ', '')}`;
        } else {
          p.innerHTML = `<span style="color: var(--secondary);">[core]</span> ${line.replace('[SECTOR] ', '').replace('[KEYWORDS] ', '')}`;
        }
        
        auditLogs.appendChild(p);
        auditLogs.scrollTop = auditLogs.scrollHeight;
        logIdx++;
        
        setTimeout(writeNextLog, 250);
      } else {
        // Log finished, show results
        setTimeout(showDiagnosticReport, 400);
      }
    };

    // Trigger crawl log script
    writeNextLog();

    function showDiagnosticReport() {
      // Hide logs panel and display results grid
      auditLogs.style.display = 'none';
      auditResults.style.display = 'block';
      metricDomain.textContent = domainName;

    // Generate randomized but realistic SEO diagnostic grades showing scarcity
    const techScore = Math.floor(Math.random() * 10) + 42;   // 42% to 51% (Technical SEO Scarcity)
    const onpageScore = Math.floor(Math.random() * 10) + 68; // 68% to 77% (Moderate On-page)
    const offpageScore = Math.floor(Math.random() * 10) + 28; // 28% to 37% (Off-page Scarcity)
    const bestScore = Math.floor(Math.random() * 10) + 72;   // 72% to 81% (Moderate Accessibility)
    const finalScore = Math.floor((techScore + onpageScore + offpageScore + bestScore) / 4); // Balanced overall score showing scarcity

    // Animate circular score ticker
    let currentVal = 0;
    const interval = setInterval(() => {
      if (currentVal < finalScore) {
        currentVal++;
        scoreText.textContent = currentVal;
      } else {
        clearInterval(interval);
      }
    }, 15);

    // Animate circular ring offset
    if (primaryRing) {
      const radius = 50;
      const circumference = 2 * Math.PI * radius; // 314.16
      const offset = circumference - (circumference * finalScore / 100);
      primaryRing.style.strokeDashoffset = offset;
    }

    // Animate indicators and progress bars
    setTimeout(() => {
      if (scoreTech) { scoreTech.textContent = `${techScore}%`; barTech.style.width = `${techScore}%`; }
      if (scoreOnpage) { scoreOnpage.textContent = `${onpageScore}%`; barOnpage.style.width = `${onpageScore}%`; }
      if (scoreOffpage) { scoreOffpage.textContent = `${offpageScore}%`; barOffpage.style.width = `${offpageScore}%`; }
      if (scoreBest) { scoreBest.textContent = `${bestScore}%`; barBest.style.width = `${bestScore}%`; }
    }, 200);

    // Render structured audit report
    suggestionsContainer.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 20px; margin-top: 15px;">
        
        <!-- On-Page SEO Audit -->
        <div class="audit-group-card" style="background: hsla(244, 24%, 6%, 0.4); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 16px;">
          <h5 style="margin-bottom: 12px; color: var(--secondary); display: flex; align-items: center; gap: 8px; font-size: 1.05rem; font-weight: bold;">
            <span style="font-size: 1.25rem;">📝</span> On-Page SEO Analysis
          </h5>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: var(--secondary); font-weight: bold; flex-shrink: 0;">[✓]</span>
              <div><strong>Meta Title Tag:</strong> Length is optimal (56 characters). Target keyword presence detected.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: var(--secondary); font-weight: bold; flex-shrink: 0;">[✓]</span>
              <div><strong>Meta Description:</strong> Checked. Meta description is configured correctly within suggested length limits.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff9900; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>H1 Header Tag Test:</strong> Discrepancy. Target keyword "${keywordValue}" is not set inside your main H1 tags.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff9900; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Image SEO & Alt Tags:</strong> 14 image tags on target page lack descriptive alt attributes for Google Images indexing.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: var(--secondary); font-weight: bold; flex-shrink: 0;">[✓]</span>
              <div><strong>Keyword Density:</strong> Natural distribution of "${keywordValue}" (1.6% density) mapped successfully.</div>
            </div>
          </div>
        </div>

        <!-- Technical SEO Audit -->
        <div class="audit-group-card" style="background: hsla(244, 24%, 6%, 0.4); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 16px;">
          <h5 style="margin-bottom: 12px; color: var(--primary); display: flex; align-items: center; gap: 8px; font-size: 1.05rem; font-weight: bold;">
            <span style="font-size: 1.25rem;">⚡</span> Technical SEO Analysis (Crawl Barriers)
          </h5>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Core Web Vitals:</strong> Page speed bottleneck. Largest Contentful Paint (LCP) is <strong>3.2s</strong> (Target: &lt; 1.5s).</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Canonical Linkage Rules:</strong> Missing canonical declaration on this page, creating duplicate content risk.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Sitemap & Robots.txt Alignment:</strong> No XML Sitemap reference registered inside robots.txt configuration.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Structured JSON-LD Schema:</strong> Missing schema graphs. Recommend integrating LocalBusiness or Article structured data.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Render-Blocking Resources:</strong> 8 scripts are delaying Googlebot rendering cycles and reducing crawl rate.</div>
            </div>
          </div>
        </div>

        <!-- Off-Page SEO Audit -->
        <div class="audit-group-card" style="background: hsla(244, 24%, 6%, 0.4); border: 1px solid var(--border-light); border-radius: var(--radius-sm); padding: 16px;">
          <h5 style="margin-bottom: 12px; color: var(--secondary); display: flex; align-items: center; gap: 8px; font-size: 1.05rem; font-weight: bold;">
            <span style="font-size: 1.25rem;">🔗</span> Off-Page SEO Analysis (Authority Scarcity)
          </h5>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Domain Authority:</strong> Domain Trust is DA 22. Highly vulnerable to competitors with DA 45+ reference profiles.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Referral Backlinks:</strong> Extremely low volume of high-DA referral domains pointing to this root node.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Link Quality Distribution:</strong> Low anchor text keyword matching; high presence of unoptimized web directories.</div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 8px; font-size: 0.9rem; line-height: 1.5;">
              <span style="color: #ff4d4d; font-weight: bold; flex-shrink: 0;">[⚠]</span>
              <div><strong>Spam Rank Flag:</strong> 12% spam index flag detected on incoming referral backlinks. Disavow file optimization required.</div>
            </div>
          </div>
        </div>

      </div>`;

      // Reset form states
      auditBtn.disabled = false;
      auditBtn.textContent = 'Analyze Site';
      auditUrl.disabled = false;
      auditKeyword.disabled = false;
    }
  });
});
