/* ==========================================================================
   MAHABUB ESAN — ANONYMIZED CASE STUDIES & GATED EMAIL REQUEST ENGINE
   All revenue metrics standardized in USD • Client names kept NDA-confidential
   ========================================================================== */

const CASE_STUDIES = [
  {
    id: 'fintech-wealth-growth',
    client: 'SEBI-Registered Wealth & PMS Firm',
    industry: 'FinTech • Portfolio Management Services',
    category: 'seo-geo',
    categories: ['seo-geo', 'fintech-saas'],
    tagClass: 'tag-emerald',
    tagLabel: 'SEO • AEO • GEO • Content',
    period: '6-Month Engagement (2025)',
    role: 'SEO, Content & Growth Lead',
    featured: true,
    headline: 'From Dormant Website to $480K+ USD Organic Pipeline & 60% AI Referral Share',
    heroStat: '+372%',
    heroStatLabel: 'Organic Traffic Growth • $480K+ USD Qualified Business Generated',
    summary: 'Built a full-stack SEO, AEO, GEO, and high-trust content channel for a wealth management firm targeting High Net Worth Individuals — capped at just 5 strategic content pieces per month.',
    miniMetrics: [
      { value: '99 → 1,091', label: 'Keywords Ranked' },
      { value: '1 → 12', label: 'AI Overviews' },
      { value: '108', label: 'HNI Inquiries' }
    ],
    challenge: 'The firm relied almost entirely on paid acquisition and offline referrals while organic search contributed near-zero leads. With a strict cap of 5 content pieces per month and an institutional HNI audience ($60K+ minimum investment tickets), every technical fix and editorial piece had to tie directly to qualified inquiries.',
    strategy: [
      'Phase 1 — Technical Foundation: Resolved Core Web Vitals (LCP, INP, CLS), improved Webflow page speed, and repaired XML sitemaps, robots.txt, and canonicals via Screaming Frog.',
      'Phase 2 — Revenue Page Optimization: Re-engineered homepage, PMS service pages, and portfolio pages around high-intent investor search queries.',
      'Phase 3 — MOFU & BOFU Content Strategy: Prioritized commercial comparison topics ("TWRR vs XIRR", "PMS minimum investment", "phases of portfolio management") over vanity traffic.',
      'Phase 4 — AEO & GEO Execution: Engineered comparison tables, Q&A modules, and schema markup so Google AI Overviews, ChatGPT, and Perplexity cited the firm directly.',
      'Phase 5 — Authority & Internal Link Funnel: Connected educational content directly to inquiry forms while lifting Domain Rating from 11 to 24 and linking domains from 7 to 96.'
    ],
    metricsTable: [
      { metric: 'Organic Search Users (GA4)', before: '1,896', after: '8,952', delta: '+372%' },
      { metric: 'Search Clicks (GSC)', before: '3,320', after: '9,480 (15.5K total)', delta: '+186%' },
      { metric: 'Search Impressions', before: '87,200', after: '530,000 (1.08M total)', delta: '+508%' },
      { metric: 'Keywords Ranked', before: '99', after: '1,091', delta: '+1,002% (10x)' },
      { metric: 'Top-3 Rankings', before: '1', after: '20', delta: '+1,900%' },
      { metric: 'Google AI Overviews', before: '1', after: '12', delta: '+1,100%' },
      { metric: 'AI / LLM Referral Traffic', before: '66 users', after: '805 users (~60% LLM)', delta: '+1,119.7%' },
      { metric: 'Domain Rating / Linking Domains', before: 'DR 11 / 7 domains', after: 'DR 24 / 96 domains', delta: '+13 DR / +89' },
      { metric: 'Qualified Inquiries & Revenue', before: 'Near Zero', after: '108 Leads • $480K+ USD', delta: 'Primary Channel' }
    ],
    tools: ['Screaming Frog', 'Google Search Console', 'GA4', 'Ahrefs', 'Webflow', 'JSON-LD Schema', 'ChatGPT & Perplexity GEO']
  },
  {
    id: 'edtech-growth-sprint',
    client: 'National Higher-Education Platform',
    industry: 'EdTech • Online & Distance Degrees',
    category: 'seo-geo',
    categories: ['seo-geo', 'fintech-saas'],
    tagClass: 'tag-emerald',
    tagLabel: 'SEO • GEO • Content • CRO',
    period: '4-Month Sprint (2026)',
    role: 'SEO, Content & GEO Specialist',
    featured: true,
    headline: 'Scaling Organic Share from 3.79% to 27.17% & Boosting Student Form Fills by +117%',
    heroStat: '+117%',
    heroStatLabel: 'Form-Fill Lead Growth • 4.02M Search Impressions in 4 Months',
    summary: 'Executed a 4-month Technical SEO, Core Web Vitals, GEO, and conversion-funnel sprint that transformed organic search from a 3.79% afterthought into the platform’s #2 acquisition channel.',
    miniMetrics: [
      { value: '20.6K', label: 'Organic Clicks' },
      { value: '17 → 71', label: 'Mobile Speed' },
      { value: '300', label: 'AI Overviews' }
    ],
    challenge: 'Paid and display advertising carried nearly all student acquisition while organic search contributed only 3.79% of traffic. Mobile PageSpeed sat at 17/100 (18.2s LCP, 0.837 CLS), hurting both rankings and form completions.',
    strategy: [
      'Technical Speed Overhaul: Eliminated render-blocking JS/CSS, optimized media, fixed layout shift (CLS 0.837 → 0.081), and boosted Mobile PageSpeed from 17 to 71.',
      'High-Intent Content Hubs: Created and refreshed decision-support tools and guides (CGPA Calculator +562%, Career & University Comparisons +153%) targeting MOFU/BOFU learners.',
      'Internal Linking as a Conversion Funnel: Connected editorial articles to comparison hubs with high-visibility CTA banners and lead-capture forms.',
      'GEO & AI Citation Engineering: Structured direct Q&A answers doubling Google AI Overviews from 147 to 300 (+104%) and reaching 1.3K AI citations across ChatGPT & AI search.'
    ],
    metricsTable: [
      { metric: 'Organic Traffic Share (GA4)', before: '3.79%', after: '27.17%', delta: '+617% Share' },
      { metric: 'Qualified Lead Form Fills', before: '41 / mo', after: '89 / mo', delta: '+117%' },
      { metric: 'Organic Clicks & Impressions', before: 'Baseline', after: '20.6K clicks / 4.02M impr.', delta: 'Avg Pos 6.4' },
      { metric: 'Non-Branded Click Share', before: 'Low', after: '96% Net-New Audience', delta: 'High Discovery' },
      { metric: 'Mobile PageSpeed Score', before: '17 / 100', after: '71 / 100', delta: '+54 pts' },
      { metric: 'Largest Contentful Paint (LCP)', before: '18.2s', after: '1.7s', delta: '91% Faster' },
      { metric: 'Top-3 Tracked Keywords', before: '55', after: '106', delta: '+93%' },
      { metric: 'Google AI Overviews', before: '147', after: '300', delta: '+104%' },
      { metric: 'AI Citations / Cited Pages', before: 'Baseline', after: '1.3K (+79.6%) / 142 pages', delta: 'ChatGPT Cited' }
    ],
    tools: ['Google Search Console', 'GA4', 'PageSpeed Insights', 'Screaming Frog', 'Semrush', 'Schema Markup', 'CRO Funnel Design']
  },
  {
    id: 'saas-marketplace-growth',
    client: 'B2B Affiliate & Referral SaaS Platform',
    industry: 'B2B SaaS • Dual-Sided Marketplace',
    category: 'fintech-saas',
    categories: ['seo-geo', 'fintech-saas'],
    tagClass: 'tag-gold',
    tagLabel: 'SaaS SEO • Content • CRO',
    period: '10-Month Program (2025–2026)',
    role: 'Growth & Content Strategist (Sole Lead)',
    featured: true,
    headline: 'Zero to 4,040 Monthly Organic Clicks & 135+ Free Trial Signups via Uncontested Keyword Gaps',
    heroStat: '0 → 4,040',
    heroStatLabel: 'Monthly Organic Clicks • 81% Non-Branded • 135+ SaaS Trial Signups',
    summary: 'Outmaneuvered legacy SaaS competitors by discovering 500+ low-difficulty, high-intent commercial queries and engineering a programmatic marketplace + competitor comparison funnel.',
    miniMetrics: [
      { value: '135+', label: 'Trial Signups' },
      { value: '1 → 20', label: 'Top-3 Rankings' },
      { value: '81%', label: 'Non-Branded' }
    ],
    challenge: 'The SaaS platform relied 100% on paid advertising and cold outreach with near-zero organic clicks and an average position of 40.8 (Page 4). Legacy competitors dominated broad KD 50+ head terms.',
    strategy: [
      'Phase 1 — Technical Repair: Fixed crawl/index blocks, cleaned canonicals and URL hierarchy, and repaired Core Web Vitals.',
      'Phase 2 — Blue-Ocean Keyword Gap: Identified specific commercial program queries with KD 15–25 and immediate signup intent overlooked by larger competitors.',
      'Phase 3 — Marketplace & Comparison Funnel: Launched 100+ dedicated marketplace landing pages + SaaS competitor comparisons with above-the-fold CTAs driving directly into free trials.',
      'Phase 4 — Off-Page Authority: Secured SaaS guest posts, G2/Capterra placements, and niche directory links to accelerate Top-3 consolidation.'
    ],
    metricsTable: [
      { metric: 'Monthly Organic Clicks', before: '~0', after: '4,040 / month', delta: 'Zero → Scale' },
      { metric: 'Search Impressions', before: '261,000', after: '842,000', delta: '+222%' },
      { metric: 'Keywords Ranked', before: '362', after: '1,091', delta: '+201% (3x)' },
      { metric: 'Average Search Position', before: '40.8', after: '28.9', delta: '+11.9 Pos' },
      { metric: 'Top-3 Rankings', before: '1', after: '20 Commercial KWs', delta: '+1,900%' },
      { metric: 'Positions 4–10', before: '20', after: '72', delta: '+260%' },
      { metric: 'Non-Branded Traffic Share', before: 'Minimal', after: '81% of all clicks', delta: 'Net-New Users' },
      { metric: 'Organic Free Trial Signups', before: '0', after: '135+ (~3.3% CVR)', delta: 'Zero Ad Spend' }
    ],
    tools: ['Google Search Console', 'Ahrefs', 'Semrush', 'Technical SEO Audits', 'Programmatic Landing Pages', 'CRO Funnel Mapping']
  },
  {
    id: 'payfi-web3-ecosystem',
    client: 'U-topia Ecosystem (u-topia.com)',
    liveUrl: 'https://u-topia.com',
    industry: 'Web3 • PayFi, Topi AI, U-Card, Wallet & DEX',
    category: 'web3-community',
    categories: ['web3-community', 'social-paid', 'seo-geo'],
    tagClass: 'tag-blue',
    tagLabel: 'Social • Community • Quests • SEO • BD',
    period: 'Full-Stack Leadership (2025–2026)',
    role: 'Marketing Lead, Community Manager & SEO Architect',
    featured: true,
    headline: '2.4M Social Impressions (9.1% ER), 5.5K+ Discord, 52.4K+ Quests & +140% Website Growth',
    heroStat: '2.4M+',
    heroStatLabel: 'Social Impressions (9.1% ER) • +140% Visitors • -50% Bounce Rate',
    summary: 'Led full-stack social media design, Discord/Telegram community operations, listing trust restoration (CMC/CoinGecko), exchange/MM BD outreach, and technical SEO across Topi AI, U-Pay/U-Card, U-Wallet, U-Rewards & U-Dex.',
    miniMetrics: [
      { value: '9.1% ER', label: '219.3K Engagements' },
      { value: '-50%', label: 'Bounce Rate Drop' },
      { value: '5,529+', label: 'Discord Community' }
    ],
    challenge: 'Despite an ambitious multi-product PayFi suite (Topi AI, U-Pay & U-Card, U-Wallet, U-Rewards & U-Dex), the brand suffered from generic low-engagement social posts, inaccurate CoinMarketCap/CoinGecko data, 84.84% bounce rate, 3-second average visits, and 70+ oversized images.',
    strategy: [
      'Living Brand & Social Psychology: Replaced generic promo posts with high-contrast 60/40 visual storytelling, infographics, short-form video, and Link-in-Reply distribution reaching 2.4M impressions, 57.5K reposts & 9.1% engagement rate.',
      'Discord & Telegram Operations: Architected server channels, moderation workflows, announcement calendars, AMA activations, and winner verification tickets scaling Discord from ~2K to 5,529+ members.',
      'Ecosystem Trust & BD Outreach: Corrected inaccurate token listings across CoinMarketCap, CoinGecko & 10+ directories while conducting outreach to exchanges, market makers, AMA hosts & Web3 partners.',
      'Search-First Technical Rebuild: Converted 70+ images to WebP, deferred JS, cut load times from 3.2s to 1.5s, and lifted average visit duration from 0:03 to 3:15 (+6,000%).'
    ],
    metricsTable: [
      { metric: 'X / Twitter Impressions & ER', before: 'Low Reach', after: '2.4M impr. • 9.1% ER', delta: '219.3K Actions' },
      { metric: 'Reposts / Likes / Replies', before: 'Minimal', after: '57.5K / 47.4K / 6.4K', delta: 'High Signal' },
      { metric: 'Discord Community Members', before: '~2,000', after: '5,529+', delta: '+150%' },
      { metric: 'TaskOn & Galxe Quest Scale', before: 'Baseline', after: '52.4K+ TaskOn • 21.2K Galxe', delta: '11.3x Co-Marketing' },
      { metric: 'Website Visitors (6–8 wks)', before: '277', after: '651', delta: '+140%' },
      { metric: 'Bounce Rate', before: '84.84%', after: '34.87%', delta: '-50% Drop' },
      { metric: 'Average Visit Duration', before: '00:00:03', after: '00:03:15', delta: '+6,000%' },
      { metric: 'Page Load Speed', before: '3.2s', after: '1.5s', delta: '2x Faster' },
      { metric: 'Ecosystem Listings', before: 'Inaccurate', after: 'CMC, CoinGecko + 10+ Fixed', delta: 'Trust Restored' }
    ],
    tools: ['Figma & Canva', 'X / Twitter Psychology', 'Discord Architecture', 'Telegram Ops', 'Galxe & TaskOn', 'BD & Partner Outreach', 'Screaming Frog', 'Semrush', 'CMC / CoinGecko']
  },
  {
    id: 'paid-marketing-kol-engine',
    client: '6-Channel Paid Ads & KOL Launch Campaigns',
    industry: 'Meta • X • LinkedIn • Google • Telegram • Reddit + KOLs',
    category: 'social-paid',
    categories: ['social-paid', 'web3-community', 'fintech-saas'],
    tagClass: 'tag-gold',
    tagLabel: 'Paid Marketing • KOL Campaigns • CRO',
    period: 'Multi-Brand Acquisition (2020–2026)',
    role: 'Paid Acquisition & KOL Campaign Lead',
    featured: true,
    headline: '5M+ KOL Launch Impressions, +200% Engagement Lift & -25% Paid CAC Across 6 Ad Networks',
    heroStat: '6 Channels',
    heroStatLabel: 'Facebook • X • LinkedIn • Google • Telegram • Reddit Ads + KOL Ops',
    summary: 'Architected performance-tracked paid acquisition funnels and crypto/B2B KOL launch campaigns across 6 ad platforms — pairing thumb-stopping creative tests with CAPI/GA4 attribution and BOFU landing page CRO.',
    miniMetrics: [
      { value: '5M+', label: 'KOL Launch Reach' },
      { value: '-25% CAC', label: '+89% Campaign CVR' },
      { value: '+200%', label: 'Engagement Lift' }
    ],
    challenge: 'Founders routinely burn budgets on disconnected ad creatives, unvetted KOLs with inflated followers, and broken attribution — leading to soaring CAC and zero visibility into which channel actually produces paying users.',
    strategy: [
      'Facebook & Instagram (Meta Ads): Full-funnel prospecting, lookalikes, Reels & carousel hook testing, and retargeting sequences backed by Meta Pixel + Conversions API (CAPI).',
      'Twitter / X, Telegram & Reddit Ads: High-signal promoted threads, follower lookalikes, channel-targeted Telegram Sponsored Messages & Mini-App funnels, plus authentic subreddit conversation ads.',
      'LinkedIn & Google Ads: B2B ABM Thought Leader Ads & Lead Gen Forms for founders/VCs alongside commercial Google Search, Performance Max & YouTube hooks with strict negative-keyword hygiene.',
      'KOL & Influencer Marketing: Vetted creator rosters across X, YouTube & Telegram (English, Bangla, Hindi, Tamil & Telugu) — driving 5M+ launch-week impressions and +200% engagement for Epik Prime & Web3 launches.'
    ],
    metricsTable: [
      { metric: 'Paid Acquisition Channels', before: 'Siloed Spend', after: 'Meta, X, LinkedIn, Google, TG & Reddit', delta: '6-Channel Funnel' },
      { metric: 'KOL Week-1 Launch Reach (Epik)', before: 'Pre-Launch', after: '5M+ Launch Impressions', delta: '+200% Social ER' },
      { metric: 'Regional Acquisition (CoinField)', before: 'High Paid CAC', after: '1,100+ leads • 600+ signups', delta: '-25% CAC / +89% CVR' },
      { metric: 'Travel Venture Campaigns (Holidayz)', before: 'Offline Only', after: '100+ paying clients • $100K+ USD', delta: '80% MoM Growth' },
      { metric: 'Attribution & Creative Testing', before: 'Untracked', after: 'Server-Side GTM + CAPI + GA4', delta: 'Full ROAS Clarity' }
    ],
    tools: ['Meta Ads Manager', 'X Ads', 'LinkedIn Campaign Manager', 'Google Ads', 'Telegram Ads', 'Reddit Ads', 'GA4 & Server GTM', 'KOL Vetting & Tracking']
  },
  {
    id: 'taquant-bd-vc-relations',
    client: 'TA Quant (taquant.com) & Strategic Partnerships',
    liveUrl: 'https://www.taquant.com',
    industry: 'Quantitative Trading • Multi-Agent AI • Venture Capital',
    category: 'web3-community',
    categories: ['web3-community', 'fintech-saas'],
    tagClass: 'tag-gold',
    tagLabel: 'Business Development • VC Relations',
    period: 'BD & Institutional Growth (2022–2026)',
    role: 'Business Development & VC Relations Lead',
    featured: false,
    headline: 'Building Direct VC Pipelines, Liquidity Alliances & +70% B2B Partner Network Expansion',
    heroStat: '+70%',
    heroStatLabel: 'Partner Network Growth • Institutional VC, Exchange & MM Deal Flow',
    summary: 'Led Business Development and Venture Capital relations for TA Quant (institutional crypto quantitative trading & multi-agent AI), alongside exchange/MM outreach for U-topia and +70% B2B partner expansion at Holidayz Ltd.',
    miniMetrics: [
      { value: 'VC & Funds', label: 'Direct Investor Pipeline' },
      { value: '-30% Cost', label: 'B2B Negotiations' },
      { value: '$100K+ USD', label: '9-Mo Venture Revenue' }
    ],
    challenge: 'Technical quant teams and early Web3 protocols often struggle to translate deep engineering advantages into investor-ready narratives, institutional liquidity relationships, and revenue-generating B2B partnerships.',
    strategy: [
      'Venture Capital Relations (TA Quant): Built targeted outreach pipelines to Web3 VCs, angel syndicates, and strategic funds backed by crisp institutional pitch narratives and founder-level intros.',
      'Exchange, Market-Maker & Ecosystem BD: Negotiated co-marketing quests (generating 48,175 participants), AMA partnerships, and listing accuracy across CMC, CoinGecko & 10+ directories.',
      'Commercial B2B Scaling (Holidayz Ltd.): Co-founded a 45-person operation, expanded airline/hotel supplier partnerships by +70% in 3 months, cut procurement costs by 30%, and drove $100K+ USD revenue in 9 months.'
    ],
    metricsTable: [
      { metric: 'TA Quant VC & Partner Pipeline', before: 'Outbound Gap', after: 'Active Web3 VC, MM & Ecosystem Flow', delta: 'Institutional Positioning' },
      { metric: 'Co-Marketing Quest Multiplier', before: '4,256 Solo', after: '48,175 Co-Marketed Participants', delta: '11.3x Partner Lift' },
      { metric: 'B2B Supplier Network (Holidayz)', before: 'Baseline', after: '+70% Partners in 3 Months', delta: '-30% Procurement Cost' },
      { metric: 'Venture Revenue (Holidayz)', before: '$0 Launch', after: '$100K+ USD in 9 Months', delta: '80% MoM Growth' }
    ],
    tools: ['VC Outreach & CRM', 'Pitch & Narrative Decks', 'LinkedIn & Telegram BD', 'Exchange & MM Relations', 'Co-Marketing Alliances', 'Notion & HubSpot']
  },
  {
    id: 'web3-quest-activation',
    client: 'U-topia Quest & On-Chain Staking Activation',
    liveUrl: 'https://u-topia.com',
    industry: 'Web3 • Galxe, TaskOn & Zealy Funnels',
    category: 'web3-community',
    categories: ['web3-community', 'social-paid'],
    tagClass: 'tag-blue',
    tagLabel: 'Community • Quests • Co-Marketing',
    period: 'Multi-Campaign Sprint (2025)',
    role: 'Campaign Architect & Community Lead',
    featured: false,
    headline: '52,431+ Quest Participants & 21.2K Galxe Followers Converting Social Reach Into On-Chain Staking',
    heroStat: '48,175',
    heroStatLabel: 'Participants on Co-Marketed PayFi Quest • 21,242 Galxe Followers',
    summary: 'Engineered multi-stage Web3 quest funnels across Galxe, TaskOn, and Zealy with partner co-marketing that progressed users from PayFi education into verified $10 BNB staking.',
    miniMetrics: [
      { value: '21,242', label: 'Galxe Followers' },
      { value: '52.4K+', label: 'TaskOn Entries' },
      { value: '$10 BNB', label: 'Staking Gate' }
    ],
    challenge: 'Standard Web3 giveaways attract mercenary farmers who churn immediately. The ecosystem needed repeatable quest funnels that educated users, grew owned Discord/Telegram channels, and required verifiable on-chain product activity.',
    strategy: [
      'Branded Galxe Hub: Built a reusable 21,242-follower community space with a 4-part PayFi onboarding quest collection (tokenomics, whitepaper quiz, 7-day Discord participation).',
      'Co-Marketing Distribution: Paired an ecosystem awareness quest (4,256 participants) with a partner NFT co-marketing sprint that surged 11.3x to 48,175 participants.',
      'On-Chain Staking & Referral Ladder: Introduced a mandatory $10 BNB staking gate paired with tiered referral milestones ($5 → $100) and Discord support ticket verification.'
    ],
    metricsTable: [
      { metric: 'Partner Co-Marketed TaskOn Quest', before: 'New Launch', after: '48,175 participants', delta: '11.3x Reach' },
      { metric: 'Ecosystem Onboarding Quest', before: 'New Launch', after: '4,256 participants', delta: '100K+ Token Pool' },
      { metric: 'Branded Galxe Space Followers', before: 'Baseline', after: '21,242 followers (21K+)', delta: 'Reusable Hub' },
      { metric: 'Aggregate Galxe Campaign Joins', before: '0', after: '10,000+ joins', delta: '4 Formats' },
      { metric: 'Product Activation Gate', before: 'Social Only', after: '$10 BNB Staking + Proof', delta: 'Verified Intent' }
    ],
    tools: ['Galxe', 'TaskOn', 'Zealy', 'Discord Ticket Verification', 'Partner Co-Marketing', 'Referral Ladders']
  },
  {
    id: 'nordic-clinic-local-seo',
    client: 'Nordic Aesthetic & Cosmetic Clinic',
    industry: 'Healthcare • Local Medical Aesthetics (Europe)',
    category: 'seo-geo',
    categories: ['seo-geo'],
    tagClass: 'tag-emerald',
    tagLabel: 'Local SEO • GEO • Technical',
    period: '90-Day Transformation (2026)',
    role: 'Technical & Local SEO Strategist',
    featured: false,
    headline: 'From B- Grade to Local Search Dominance: +300–400% Traffic & 65–70% AI Overview Visibility',
    heroStat: '+300–400%',
    heroStatLabel: 'Organic Traffic Surge • ~$2,200–$3,600/mo USD Pure-Profit Bookings',
    summary: 'Uncovered and fixed a silent HTML language mismatch (en-US on a 100% local-language site), lifted Mobile PageSpeed by +61 points, and scaled qualified local patient leads by +500–800% in 90 days.',
    miniMetrics: [
      { value: 'B- → A', label: 'SEO Grade' },
      { value: '17 → 78', label: 'Mobile Speed' },
      { value: '65–70%', label: 'AI Overviews' }
    ],
    challenge: 'The clinic was invisible for commercial local treatment queries. HTML declared en-US instead of the native local language (suppressing local rankings by 30–40%), 72 images lacked alt tags, and Mobile PageSpeed sat at 17/100.',
    strategy: [
      'Language & Core Web Vitals Fix: Corrected HTML lang/schema localization, compressed hero images from 529KB to 48KB WebP (-82%), added 72 descriptive alt tags, and cut LCP from 4.2s to 0.8s.',
      'Commercial On-Page & Internal Linking: Rewrote service titles/metas for local commercial intent and engineered 40+ contextual internal links across treatment pages.',
      'Local GEO & Authority: Deployed FAQ schema and comparison Q&As for ChatGPT/Gemini/Perplexity extraction, plus 30+ local citations and health blog backlinks (DR 12 → 28).'
    ],
    metricsTable: [
      { metric: 'Monthly Organic Visits', before: '50–80', after: '250–350', delta: '+300–400%' },
      { metric: 'GSC Monthly Clicks', before: '~240 / mo', after: '~1,080 / mo', delta: '+350%' },
      { metric: 'Average Search Position', before: '32.4', after: '9.2', delta: '+23.2 Pos' },
      { metric: 'Mobile PageSpeed / LCP', before: '17/100 (4.2s)', after: '78/100 (0.8s)', delta: '+61 pts / 81% faster' },
      { metric: 'Google AI Overviews Visibility', before: '15%', after: '65–70%', delta: '+300%' },
      { metric: 'Domain Rating / Authority Score', before: 'DR 12 / AS 20', after: 'DR 28 / AS 48', delta: '+16 DR / +28 AS' },
      { metric: 'Monthly Organic Leads & Revenue', before: '0–1 leads', after: '5–8 leads • $2.2K–$3.6K/mo USD', delta: '+500–800%' }
    ],
    tools: ['Ahrefs', 'Semrush', 'Google Search Console', 'PageSpeed Insights', 'Google Business Profile', 'FAQ Schema', 'Local PR']
  },
  {
    id: 'social-exchange-growth',
    client: 'Social Media Design, Content & Exchange Scaling',
    industry: 'Infographics • Short-Form Video • Exchanges & Media',
    category: 'social-paid',
    categories: ['social-paid', 'web3-community'],
    tagClass: 'tag-gold',
    tagLabel: 'Social Design • Content • Community',
    period: '2018 – 2026 Track Record',
    role: 'Social Media Lead, Content Strategist & Head of Growth',
    featured: false,
    headline: '10M+ Impressions, 500K+ Followers, 500+ Avg Likes & 100+ Shipped Social Campaigns',
    heroStat: '10M+',
    heroStatLabel: 'Impressions Gained • 500K+ Followers • 300K+ Community • 100+ Posts',
    summary: 'Built high-clarity infographics, short-form video hooks, and 60/40 social content systems (2.5x–4x Link-in-Reply lift) across AdsCrypto, Epik Prime, CoinField, Sologenic, WenX Pro & Wolfpackbot.',
    miniMetrics: [
      { value: '500K+', label: 'Followers Scaled' },
      { value: '500+', label: 'Avg Likes / Post' },
      { value: '100+', label: 'Posts Shipped' }
    ],
    challenge: 'Crypto, FinTech, and tech audiences suffer from extreme feed fatigue. Generic product announcements get scrolled past in a second, while complex tokenomics and data stories fail unless someone understands them instantly.',
    strategy: [
      'Social Media Design & Infographics: Crafted data-first carousels and 60/40 visual hooks in Figma, Illustrator, Photoshop & Canva (+42% CTR on title cards, +150–200% engagement on annotated visuals, 500+ average likes per post).',
      'Content Writing & Link-in-Reply Loops: Authored 50+ long-form editorial articles (AdsCrypto 1K → 10K monthly traffic), executive LinkedIn ghostwriting, and platform-native X threads preserving 2.5x–4x organic reach.',
      'Exchange & Community Growth (Epik Prime, Sologenic, CoinField, WenX Pro, Wolfpackbot): Scaled Epik Telegram 15K → 40K, lifted Sologenic visibility +300%, grew WenX Pro Instagram 0 → 11K (33% platform traffic), and lifted Wolfpackbot DA 20 → 46.'
    ],
    metricsTable: [
      { metric: 'Total Social & Content Reach', before: 'Baseline', after: '10M+ Impr. • 500K+ Followers', delta: '500+ Avg Likes' },
      { metric: 'AdsCrypto Content & SEO', before: '1,000 / mo', after: '10,000 / mo (50+ articles)', delta: '10x Traffic' },
      { metric: 'Sologenic Organic Visibility', before: 'Baseline', after: '+300% GSC Impressions', delta: '+300%' },
      { metric: 'WenX Pro Social & Regional', before: '0 IG Followers', after: '11K IG • 33% Platform Traffic', delta: '4 Markets' },
      { metric: 'Wolfpackbot Authority', before: 'DA 20', after: 'DA 46 (4 months)', delta: '+130% DA' }
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'Canva', 'CapCut & Runway', 'Midjourney', 'Claude & ChatGPT', 'X / LinkedIn Systems']
  }
];

/* ==========================================================================
   RENDERERS, DEEP-DIVE MODAL & GATED EMAIL REQUEST MODAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initFeaturedCaseStudies();
  initFullCaseStudiesPage();
  initCaseStudyModal();
  initCaseRequestModal();
});

function buildCaseCardHTML(cs) {
  return `
    <article class="case-card" data-categories="${cs.categories.join(' ')}">
      <div>
        <div class="case-card-top">
          <span class="tag ${cs.tagClass}">${cs.tagLabel}</span>
          <span class="case-period">${cs.period}</span>
        </div>

        <div style="font-size: 0.8rem; color: var(--primary-dark); font-weight: 700; margin-bottom: 4px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span>${cs.client}</span>
          <span style="color: var(--text-dark); font-weight: 400;">• ${cs.industry}</span>
          ${cs.liveUrl ? `<a href="${cs.liveUrl}" target="_blank" rel="noopener" style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--secondary); text-decoration: underline;">Visit Site ↗</a>` : ''}
        </div>
        <h3 style="font-size: 1.28rem; line-height: 1.25; margin-bottom: 0.65rem;">${cs.headline}</h3>
        <p style="font-size: 0.91rem; line-height: 1.65;">${cs.summary}</p>

        <div class="case-hero-stat">
          <span class="big-num">${cs.heroStat}</span>
          <span class="big-label">${cs.heroStatLabel}</span>
        </div>

        <div class="case-metrics-row">
          ${cs.miniMetrics
            .map(
              (m) => `
            <div class="case-mini-metric">
              <strong>${m.value}</strong>
              <span>${m.label}</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="case-card-footer">
        <button type="button" class="btn btn-primary btn-sm open-cs-modal" data-cs-id="${cs.id}">
          Read Summary
        </button>
        <button type="button" class="btn btn-ghost btn-sm request-case-pdf" data-case-title="${cs.client} — ${cs.tagLabel}">
          Request Full PDF ✉
        </button>
      </div>
    </article>
  `;
}

function initFeaturedCaseStudies() {
  const container = document.getElementById('featured-case-studies');
  if (!container) return;
  const featured = CASE_STUDIES.filter((c) => c.featured);
  container.innerHTML = featured.map(buildCaseCardHTML).join('');
}

function initFullCaseStudiesPage() {
  const grid = document.getElementById('all-case-studies-grid');
  if (!grid) return;

  const renderGrid = (filter) => {
    const filtered =
      filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.categories.includes(filter));
    grid.style.opacity = '0';
    setTimeout(() => {
      grid.innerHTML = filtered.map(buildCaseCardHTML).join('');
      grid.style.opacity = '1';
    }, 150);
  };

  renderGrid('all');

  const filterBtns = document.querySelectorAll('.cs-filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGrid(btn.getAttribute('data-filter'));
    });
  });

  const hashId = window.location.hash.replace('#', '');
  if (hashId && CASE_STUDIES.some((c) => c.id === hashId)) {
    setTimeout(() => openCaseStudyModal(hashId), 250);
  }
}

// DEEP-DIVE SUMMARY MODAL
function initCaseStudyModal() {
  let backdrop = document.getElementById('cs-modal-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'cs-modal-backdrop';
    backdrop.className = 'cs-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML = `
      <div class="cs-modal" id="cs-modal-card">
        <div class="cs-modal-header" id="cs-modal-header"></div>
        <div class="cs-modal-body" id="cs-modal-body"></div>
        <div class="cs-modal-footer" id="cs-modal-footer"></div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  const closeModal = () => {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.open-cs-modal');
    if (openBtn) {
      e.preventDefault();
      openCaseStudyModal(openBtn.getAttribute('data-cs-id'));
      return;
    }
    if (e.target.closest('.cs-modal-close') || e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

function openCaseStudyModal(id) {
  const cs = CASE_STUDIES.find((c) => c.id === id);
  const backdrop = document.getElementById('cs-modal-backdrop');
  if (!cs || !backdrop) return;

  const headerEl = document.getElementById('cs-modal-header');
  const bodyEl = document.getElementById('cs-modal-body');
  const footerEl = document.getElementById('cs-modal-footer');

  headerEl.innerHTML = `
    <div>
      <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 8px;">
        <span class="tag ${cs.tagClass}">${cs.tagLabel}</span>
        <span class="mono" style="font-size: 0.74rem; color: var(--text-dark);">${cs.period} • ${cs.role}</span>
      </div>
      <h2 style="font-size: clamp(1.35rem, 2.5vw, 1.8rem); line-height: 1.22;">${cs.client} — ${cs.headline}</h2>
    </div>
    <button type="button" class="cs-modal-close" aria-label="Close case study">&times;</button>
  `;

  bodyEl.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px;">
      <div class="terminal-kpi" style="border-color: #BFE0CC; background: var(--tint-kiwi);">
        <div class="terminal-kpi-num up">${cs.heroStat}</div>
        <div class="terminal-kpi-lbl">Primary Impact</div>
      </div>
      ${cs.miniMetrics
        .map(
          (m) => `
        <div class="terminal-kpi" style="background: #FFFFFF;">
          <div class="terminal-kpi-num gold">${m.value}</div>
          <div class="terminal-kpi-lbl">${m.label}</div>
        </div>
      `
        )
        .join('')}
    </div>

    <div>
      <h3 style="font-size: 1.08rem; color: var(--primary-dark); margin-bottom: 6px;">01. Context &amp; Growth Challenge</h3>
      <p style="font-size: 0.94rem; line-height: 1.72;">${cs.challenge}</p>
    </div>

    <div>
      <h3 style="font-size: 1.08rem; color: var(--primary-dark); margin-bottom: 10px;">02. Strategic Execution</h3>
      <ul class="check-list" style="margin: 0;">
        ${cs.strategy.map((step) => `<li><span>${step}</span></li>`).join('')}
      </ul>
    </div>

    <div>
      <h3 style="font-size: 1.08rem; color: var(--primary-dark); margin-bottom: 10px;">03. Verified Before vs. After Results</h3>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Before</th>
              <th>After</th>
              <th>Impact</th>
            </tr>
          </thead>
          <tbody>
            ${cs.metricsTable
              .map(
                (row) => `
              <tr>
                <td style="color: var(--text-main); font-weight: 500;">${row.metric}</td>
                <td>${row.before}</td>
                <td class="val-after">${row.after}</td>
                <td class="val-delta">${row.delta}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <h3 style="font-size: 1.08rem; color: var(--primary-dark); margin-bottom: 10px;">04. Tools &amp; Channels Deployed</h3>
      <div class="chip-list">
        ${cs.tools.map((t) => `<span class="chip gold">${t}</span>`).join('')}
      </div>
    </div>
  `;

  footerEl.innerHTML = `
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <button type="button" class="btn btn-primary btn-sm request-case-pdf" data-case-title="${cs.client} — ${cs.tagLabel}">
        Request Full Case Study PDF via Email ✉
      </button>
      <a href="contact.html" class="btn btn-secondary btn-sm">Discuss Similar Strategy</a>
    </div>
    <button type="button" class="btn btn-ghost btn-sm cs-modal-close">Close</button>
  `;

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// =========================================================================
// GATED EMAIL REQUEST MODAL (Case Study PDFs Sent on Request Only)
// =========================================================================
function initCaseRequestModal() {
  let reqBackdrop = document.getElementById('cs-req-backdrop');
  if (!reqBackdrop) {
    reqBackdrop = document.createElement('div');
    reqBackdrop.id = 'cs-req-backdrop';
    reqBackdrop.className = 'cs-modal-backdrop';
    reqBackdrop.style.zIndex = '2700';
    reqBackdrop.setAttribute('role', 'dialog');
    reqBackdrop.setAttribute('aria-modal', 'true');
    reqBackdrop.innerHTML = `
      <div class="cs-modal" style="max-width: 600px;">
        <div class="cs-modal-header" style="background: var(--tint-yuzu);">
          <div>
            <span class="mono" style="font-size: 0.7rem; color: var(--primary-dark); font-weight: 700; text-transform: uppercase;">Private Access Request</span>
            <h2 style="font-size: 1.4rem; margin-top: 3px;">Request Full Case Study PDF</h2>
          </div>
          <button type="button" class="cs-modal-close req-modal-close" aria-label="Close request modal">&times;</button>
        </div>

        <div class="cs-modal-body" style="gap: 1rem;">
          <p style="font-size: 0.9rem; line-height: 1.6;">
            To respect client confidentiality, full unredacted case study PDFs are shared directly via email. Customize the quick template below and click <strong>Send Request via Email</strong>.
          </p>

          <div>
            <label class="tool-lbl" for="req-case-name">Requested Case Study</label>
            <input type="text" id="req-case-name" class="input-field" readonly style="font-weight: 600; background: #F4ECE2;">
          </div>

          <div class="tool-mini-grid">
            <div>
              <label class="tool-lbl" for="req-user-name">Your Name</label>
              <input type="text" id="req-user-name" class="input-field" placeholder="e.g., Alex Morgan">
            </div>
            <div>
              <label class="tool-lbl" for="req-user-company">Company / Role</label>
              <input type="text" id="req-user-company" class="input-field" placeholder="e.g., Founder at Acme">
            </div>
          </div>

          <div>
            <label class="tool-lbl" for="req-user-msg">Short Message (Pre-filled Template — Feel Free to Edit)</label>
            <textarea id="req-user-msg" class="input-field" rows="5"></textarea>
          </div>
        </div>

        <div class="cs-modal-footer">
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <a id="req-mailto-btn" href="mailto:mahbubkhanesan@gmail.com" class="btn btn-primary btn-sm">Send Request via Email ↗</a>
            <button type="button" id="req-copy-btn" class="btn btn-secondary btn-sm">Copy Email Template</button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm req-modal-close">Cancel</button>
        </div>
      </div>
    `;
    document.body.appendChild(reqBackdrop);
  }

  const closeReq = () => {
    reqBackdrop.classList.remove('open');
    const mainModal = document.getElementById('cs-modal-backdrop');
    if (!mainModal || !mainModal.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  };

  const syncMailto = () => {
    const caseName = document.getElementById('req-case-name').value;
    const uName = document.getElementById('req-user-name').value.trim();
    const uComp = document.getElementById('req-user-company').value.trim();
    const msg = document.getElementById('req-user-msg').value.trim();

    const sig = uName ? `\n\nBest regards,\n${uName}${uComp ? ` (${uComp})` : ''}` : '';
    const fullBody = `${msg}${sig}`;
    const subject = `Case Study Access Request: ${caseName}`;
    document.getElementById('req-mailto-btn').href =
      `mailto:mahbubkhanesan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
  };

  ['req-user-name', 'req-user-company', 'req-user-msg'].forEach((id) => {
    document.getElementById(id).addEventListener('input', syncMailto);
  });

  document.getElementById('req-copy-btn').addEventListener('click', (e) => {
    const caseName = document.getElementById('req-case-name').value;
    const uName = document.getElementById('req-user-name').value.trim();
    const uComp = document.getElementById('req-user-company').value.trim();
    const msg = document.getElementById('req-user-msg').value.trim();
    const text = `Subject: Case Study Access Request: ${caseName}\n\n${msg}${uName ? `\n\nBest regards,\n${uName}${uComp ? ` (${uComp})` : ''}` : ''}`;
    navigator.clipboard.writeText(text).then(() => {
      const btn = e.currentTarget;
      const orig = btn.textContent;
      btn.textContent = 'Template Copied ✓';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('copied');
      }, 1700);
    });
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.request-case-pdf');
    if (trigger) {
      e.preventDefault();
      const title = trigger.getAttribute('data-case-title') || 'Growth & Marketing Case Study';
      document.getElementById('req-case-name').value = title;
      document.getElementById('req-user-msg').value =
        `Hi Mahabub,\n\nI reviewed your portfolio summary for "${title}" and would love to request access to the full PDF case study.\n\nWe are currently exploring support around social media marketing, community growth, business development, or SEO/GEO and would appreciate reviewing the detailed results.`;
      syncMailto();
      reqBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      return;
    }
    if (e.target.closest('.req-modal-close') || e.target === reqBackdrop) {
      closeReq();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reqBackdrop.classList.contains('open')) {
      closeReq();
    }
  });
}
