const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// Load configurations
let CONFIG = { username: "admin", password: "change-this-password", port: 3000 };
const configPath = path.join(__dirname, 'config.json');
try {
  if (fs.existsSync(configPath)) {
    CONFIG = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  }
} catch (e) {
  console.error("Could not load config.json, using defaults.", e);
}

// Memory session store
const ACTIVE_SESSIONS = new Set();

// MIME Types mapping
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.ico': 'image/x-icon'
};

// Helper: parse request cookies
function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    cookieHeader.split(';').forEach(cookie => {
      const parts = cookie.split('=');
      list[parts.shift().trim()] = decodeURI(parts.join('='));
    });
  }
  return list;
}

// Helper: check if session is authenticated
function isAuthenticated(req) {
  const cookies = parseCookies(req);
  return cookies.SessionToken && ACTIVE_SESSIONS.has(cookies.SessionToken);
}

// Helper: read POST request body
function getRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      resolve(body);
    });
    req.on('error', err => {
      reject(err);
    });
  });
}

// Helper: Send JSON response
function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Dynamic post generator logic
function handlePublish(req, res) {
  if (!isAuthenticated(req)) {
    return sendJSON(res, 401, { error: "Unauthorized access" });
  }

  getRequestBody(req).then(body => {
    try {
      const payload = JSON.parse(body);
      const { title, description, category, slug, headline, content } = payload;

      if (!title || !description || !category || !slug || !headline || !content) {
        return sendJSON(res, 400, { error: "Missing required fields" });
      }

      // Format Slug cleanly
      const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-_]/g, '-').replace(/-+/g, '-');
      const filename = `${cleanSlug}.html`;
      const blogPostPath = path.join(__dirname, 'blog', filename);

      // 1. Calculate Read Time
      const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).filter(w => w.length > 0).length;
      const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

      // 2. Formatting Current Date
      const today = new Date();
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = today.toLocaleDateString('en-US', options); // e.g. July 7, 2026
      const datetimeString = today.toISOString().split('T')[0]; // e.g. 2026-07-07

      // 3. Generate Schema
      const canonicalUrl = `https://mahabubesan.carrd.co/blog/${filename}`;
      const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": title,
        "description": description,
        "datePublished": datetimeString,
        "author": {
          "@type": "Person",
          "name": "Mahabub Esan",
          "url": "https://mahabubesan.carrd.co"
        },
        "publisher": {
          "@type": "Person",
          "name": "Mahabub Esan"
        }
      }, null, 2);

      // 4. Compile Template
      const templatePath = path.join(__dirname, 'blog', 'template-post.html');
      if (!fs.existsSync(templatePath)) {
        return sendJSON(res, 500, { error: "Blog template-post.html is missing inside blog/ directory" });
      }

      let template = fs.readFileSync(templatePath, 'utf8');
      template = template
        .replace(/{{TITLE}}/g, title)
        .replace(/{{DESCRIPTION}}/g, description)
        .replace(/{{CANONICAL}}/g, canonicalUrl)
        .replace(/{{JSON_LD}}/g, jsonLd)
        .replace(/{{CATEGORY}}/g, category)
        .replace(/{{HEADLINE}}/g, headline)
        .replace(/{{DATETIME}}/g, datetimeString)
        .replace(/{{DATE}}/g, formattedDate)
        .replace(/{{READ_TIME}}/g, readTime)
        .replace(/{{CONTENT}}/g, content);

      // Write compiled HTML
      fs.writeFileSync(blogPostPath, template, 'utf8');

      // 5. Append card to blog.html listings page
      const blogIndexPath = path.join(__dirname, 'blog.html');
      if (fs.existsSync(blogIndexPath)) {
        let blogIndexHtml = fs.readFileSync(blogIndexPath, 'utf8');
        const marker = '<!-- ARTICLE_INSERT_MARKER -->';
        
        if (blogIndexHtml.includes(marker)) {
          // Construct card HTML (desktop spans columns dynamically)
          const categoryColorClass = category.toLowerCase().includes('seo') ? 'primary' : 'secondary';
          const badgeBorder = category.toLowerCase().includes('seo') ? 'var(--border-glow)' : 'var(--secondary-glow)';
          const badgeBg = category.toLowerCase().includes('seo') ? 'hsla(263, 90%, 60%, 0.15)' : 'hsla(187, 92%, 46%, 0.15)';
          const badgeText = category.toLowerCase().includes('seo') ? 'var(--primary)' : 'var(--secondary)';

          const cardHtml = `
          <!-- Article Card Generated: ${title} -->
          <article class="card blog-post-card hover-glow-violet" data-category="${category.toLowerCase().trim()}" style="display: flex; flex-direction: column; height: 100%; transition: opacity 0.25s ease, transform 0.25s ease;">
            <span style="align-self: flex-start; background: ${badgeBg}; border: 1px solid ${badgeBorder}; color: ${badgeText}; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; padding: 3px 8px; border-radius: 4px; margin-bottom: var(--spacing-sm);">${category}</span>
            <h3 style="margin-bottom: var(--spacing-xs); font-size: 1.35rem; line-height: 1.3;">
              <a href="blog/${filename}" style="color: var(--text-main); transition: var(--transition-fast);">${title}</a>
            </h3>
            <p style="font-size: 0.95rem; flex-grow: 1;">${description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-light); padding-top: var(--spacing-sm); margin-top: var(--spacing-sm); font-size: 0.85rem; color: var(--text-dark);">
              <time datetime="${datetimeString}">${formattedDate}</time>
              <span>${readTime}</span>
            </div>
          </article>
`;
          // Inject tab if missing & card directly below insertion mark
          blogIndexHtml = insertFilterTabIfMissing(blogIndexHtml, category, false);
          blogIndexHtml = blogIndexHtml.replace(marker, marker + '\n' + cardHtml);
          fs.writeFileSync(blogIndexPath, blogIndexHtml, 'utf8');
        }
      }

      // 6. Update sitemap.xml
      const sitemapPath = path.join(__dirname, 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        let sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
        const sitemapMarker = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        
        if (sitemapXml.includes(sitemapMarker)) {
          const urlNode = `
  <url>
    <loc>${canonicalUrl}</loc>
    <lastmod>${datetimeString}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.64</priority>
  </url>`;
          sitemapXml = sitemapXml.replace(sitemapMarker, sitemapMarker + '\n' + urlNode);
          fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
        }
      }

      sendJSON(res, 200, { success: true, url: `/blog/${filename}` });
    } catch (err) {
      console.error(err);
      sendJSON(res, 500, { error: "Failed to publish post: " + err.message });
    }
  }).catch(err => {
    sendJSON(res, 500, { error: "Payload parsing failed" });
  });
}

// Dynamic photography uploader logic
function handlePhotoUpload(req, res) {
  if (!isAuthenticated(req)) {
    return sendJSON(res, 401, { error: "Unauthorized access" });
  }

  getRequestBody(req).then(body => {
    try {
      const payload = JSON.parse(body);
      const { title, description, category, filename, base64, alt, seoTitle, slug, content } = payload;

      if (!title || !description || !category || !filename || !base64 || !alt || !seoTitle || !slug || !content) {
        return sendJSON(res, 400, { error: "Missing required fields" });
      }

      // Convert base64 data to binary buffer
      const base64Data = base64.replace(/^data:image\/\w+;base64,/, "");
      const buffer = Buffer.from(base64Data, 'base64');
      
      // Clean filename to prevent filesystem vulnerabilities
      const cleanFilename = filename.toLowerCase().replace(/[^a-z0-9._-]/g, '-');
      const targetImagePath = path.join(__dirname, 'images', cleanFilename);
      fs.writeFileSync(targetImagePath, buffer);

      // Clean slug and determine details page path
      const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-_]/g, '-').replace(/-+/g, '-');
      const filenameHtml = `${cleanSlug}.html`;
      const photoPostPath = path.join(__dirname, 'photography', filenameHtml);

      // Format Current Date
      const today = new Date();
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = today.toLocaleDateString('en-US', options); // e.g. July 7, 2026
      const datetimeString = today.toISOString().split('T')[0];

      // Canonical link
      const canonicalUrl = `https://mahabubesan.carrd.co/photography/${filenameHtml}`;

      // Compile Details Page Template
      const templatePath = path.join(__dirname, 'photography', 'template-photo.html');
      if (!fs.existsSync(templatePath)) {
        return sendJSON(res, 500, { error: "Photography template-photo.html is missing inside photography/ directory" });
      }

      let template = fs.readFileSync(templatePath, 'utf8');
      template = template
        .replace(/{{TITLE}}/g, seoTitle)
        .replace(/{{DESCRIPTION}}/g, description)
        .replace(/{{CANONICAL}}/g, canonicalUrl)
        .replace(/{{CATEGORY}}/g, category.charAt(0).toUpperCase() + category.slice(1))
        .replace(/{{HEADLINE}}/g, title)
        .replace(/{{DATETIME}}/g, datetimeString)
        .replace(/{{DATE}}/g, formattedDate)
        .replace(/{{IMAGE_SRC}}/g, `../images/${cleanFilename}`)
        .replace(/{{ALT_TAG}}/g, alt)
        .replace(/{{CONTENT}}/g, content);

      // Create photography folder if not exists
      const photographyDir = path.join(__dirname, 'photography');
      if (!fs.existsSync(photographyDir)) {
        fs.mkdirSync(photographyDir);
      }

      fs.writeFileSync(photoPostPath, template, 'utf8');

      // Append photo card directly to photography.html gallery grid
      const photoHtmlPath = path.join(__dirname, 'photography.html');
      if (fs.existsSync(photoHtmlPath)) {
        let photoHtml = fs.readFileSync(photoHtmlPath, 'utf8');
        const marker = '<!-- PHOTO_INSERT_MARKER -->';
        
        if (photoHtml.includes(marker)) {
          const cardHtml = `
          <!-- Photo Generated: ${title} -->
          <a href="photography/${filenameHtml}" class="card photo-item hover-glow-violet" data-category="${category}" style="display: block; padding: 0; overflow: hidden; border-radius: var(--radius-md); text-decoration: none; color: inherit;">
            <div style="width: 100%; height: 280px; overflow: hidden; position: relative;">
              <img src="images/${cleanFilename}" alt="${alt}" style="width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition-slow);" class="gallery-img">
              <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: var(--spacing-sm); background: linear-gradient(0deg, rgba(0,0,0,0.85) 0%, transparent 100%);">
                <h4 style="font-size: 1.1rem; margin-bottom: 2px;">${title}</h4>
                <p style="font-size: 0.8rem; margin-bottom: 0; color: var(--text-muted);">${category.charAt(0).toUpperCase() + category.slice(1)} — View Details</p>
              </div>
            </div>
          </a>
`;
          photoHtml = insertFilterTabIfMissing(photoHtml, category, true);
          photoHtml = photoHtml.replace(marker, marker + '\n' + cardHtml);
          fs.writeFileSync(photoHtmlPath, photoHtml, 'utf8');
        }
      }

      // Update sitemap.xml
      const sitemapPath = path.join(__dirname, 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        let sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
        const sitemapMarker = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
        
        if (sitemapXml.includes(sitemapMarker)) {
          const urlNode = `
  <url>
    <loc>${canonicalUrl}</loc>
    <lastmod>${datetimeString}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.64</priority>
  </url>`;
          sitemapXml = sitemapXml.replace(sitemapMarker, sitemapMarker + '\n' + urlNode);
          fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
        }
      }

      sendJSON(res, 200, { success: true, url: `/photography/${filenameHtml}` });
    } catch (err) {
      console.error(err);
      sendJSON(res, 500, { error: "Failed to upload photo: " + err.message });
    }
  }).catch(err => {
    sendJSON(res, 500, { error: "Payload parsing failed" });
  });
}

// PDF CV uploader logic
function handleCvUpload(req, res) {
  if (!isAuthenticated(req)) {
    return sendJSON(res, 401, { error: "Unauthorized access" });
  }

  getRequestBody(req).then(body => {
    try {
      const payload = JSON.parse(body);
      const { base64 } = payload;

      if (!base64) {
        return sendJSON(res, 400, { error: "Missing file payload" });
      }

      // Convert base64 data to binary buffer
      const base64Data = base64.replace(/^data:application\/pdf;base64,/, "");
      const buffer = Buffer.from(base64Data, 'base64');

      // Enforce assets folder existence
      const assetsDir = path.join(__dirname, 'assets');
      if (!fs.existsSync(assetsDir)) {
        fs.mkdirSync(assetsDir, { recursive: true });
      }

      const targetPath = path.join(assetsDir, 'Mahabub_Esan_CV.pdf');
      fs.writeFileSync(targetPath, buffer);

      sendJSON(res, 200, { success: true });
    } catch (err) {
      console.error(err);
      sendJSON(res, 500, { error: "Failed to upload CV: " + err.message });
    }
  }).catch(err => {
    sendJSON(res, 500, { error: "Payload parsing failed" });
  });
}

// Get current metadata of a page
function handleGetPageMeta(req, res, searchParams) {
  if (!isAuthenticated(req)) {
    return sendJSON(res, 401, { error: "Unauthorized access" });
  }

  const page = searchParams.get('page');
  const allowedPages = ['index.html', 'about.html', 'blog.html', 'photography.html', 'contact.html'];
  if (!allowedPages.includes(page)) {
    return sendJSON(res, 400, { error: "Invalid target page" });
  }

  const filePath = path.join(__dirname, page);
  if (!fs.existsSync(filePath)) {
    return sendJSON(res, 404, { error: "File not found" });
  }

  const content = fs.readFileSync(filePath, 'utf8');

  // Parse values using regex
  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  const keywordsMatch = content.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i);
  const canonicalMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);

  const title = titleMatch ? titleMatch[1] : '';
  const description = descMatch ? descMatch[1] : '';
  const keywords = keywordsMatch ? keywordsMatch[1] : '';
  const canonical = canonicalMatch ? canonicalMatch[1] : '';

  sendJSON(res, 200, {
    title,
    description,
    keywords,
    canonical
  });
}

// Global pages SEO meta updater logic
function handleUpdatePageMeta(req, res) {
  if (!isAuthenticated(req)) {
    return sendJSON(res, 401, { error: "Unauthorized access" });
  }

  getRequestBody(req).then(body => {
    try {
      const payload = JSON.parse(body);
      const { page, title, description, keywords, canonical } = payload;

      const allowedPages = ['index.html', 'about.html', 'blog.html', 'photography.html', 'contact.html'];
      if (!allowedPages.includes(page)) {
        return sendJSON(res, 400, { error: "Invalid target page" });
      }

      if (!title || !description || !keywords || !canonical) {
        return sendJSON(res, 400, { error: "Missing required fields" });
      }

      const filePath = path.join(__dirname, page);
      if (!fs.existsSync(filePath)) {
        return sendJSON(res, 404, { error: "File not found" });
      }

      let content = fs.readFileSync(filePath, 'utf8');

      // 1. Replace <title> tag
      content = content.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);

      // 2. Replace meta description tag
      content = content.replace(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i, `<meta name="description" content="${description}"`);

      // 3. Replace meta keywords tag
      content = content.replace(/<meta\s+name=["']keywords["']\s+content=["']([^"']*)["']/i, `<meta name="keywords" content="${keywords}"`);

      // 4. Replace canonical link
      content = content.replace(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i, `<link rel="canonical" href="${canonical}"`);

      // 5. Replace open graph title property (if present)
      content = content.replace(/<meta\s+property=["']og:title["']\s+content=["']([^"']*)["']/i, `<meta property="og:title" content="${title}"`);

      // 6. Replace open graph description property (if present)
      content = content.replace(/<meta\s+property=["']og:description["']\s+content=["']([^"']*)["']/i, `<meta property="og:description" content="${description}"`);

      // 7. Replace open graph url property (if present)
      content = content.replace(/<meta\s+property=["']og:url["']\s+content=["']([^"']*)["']/i, `<meta property="og:url" content="${canonical}"`);

      // 8. Replace twitter title property (if present)
      content = content.replace(/<meta\s+name=["']twitter:title["']\s+content=["']([^"']*)["']/i, `<meta name="twitter:title" content="${title}"`);

      // 9. Replace twitter description property (if present)
      content = content.replace(/<meta\s+name=["']twitter:description["']\s+content=["']([^"']*)["']/i, `<meta name="twitter:description" content="${description}"`);

      // Write back to disk
      fs.writeFileSync(filePath, content, 'utf8');

      sendJSON(res, 200, { success: true });
    } catch (err) {
      console.error(err);
      sendJSON(res, 500, { error: "Failed to update page metadata: " + err.message });
    }
  }).catch(err => {
    sendJSON(res, 500, { error: "Payload parsing failed" });
  });
}


// Helper: Dynamically insert filter buttons in static HTML lists if missing on compile
function insertFilterTabIfMissing(htmlContent, category, isPhoto = false) {
  const lowerCategory = category.toLowerCase().trim();
  if (htmlContent.includes(`data-filter="${lowerCategory}"`)) {
    return htmlContent;
  }

  const containerClass = isPhoto ? 'class="photo-filters"' : 'class="blog-filters"';
  const containerIdx = htmlContent.indexOf(containerClass);
  if (containerIdx === -1) return htmlContent;

  const closeDivIdx = htmlContent.indexOf('</div>', containerIdx);
  if (closeDivIdx === -1) return htmlContent;

  let buttonHtml = '';
  if (isPhoto) {
    buttonHtml = `\n          <button class="tab-btn" data-filter="${lowerCategory}" style="padding: 6px 20px; border-radius: var(--radius-full); border: 1px solid var(--border-light); font-size: 0.85rem; cursor: pointer; background: transparent; color: var(--text-muted); transition: var(--transition-fast);">${category}</button>`;
  } else {
    buttonHtml = `\n          <button class="filter-btn" data-filter="${lowerCategory}" style="padding: 6px 16px; border-radius: var(--radius-full); background: hsla(244, 24%, 10%, 0.6); border: 1px solid var(--border-light); color: var(--text-muted); font-size: 0.85rem; cursor: pointer; outline: none; transition: var(--transition-fast);">${category}</button>`;
  }

  return htmlContent.slice(0, closeDivIdx) + buttonHtml + htmlContent.slice(closeDivIdx);
}

// Server router
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  let pathname = parsedUrl.pathname;

  // Authentication API endpoint
  if (pathname === '/api/login' && req.method === 'POST') {
    getRequestBody(req).then(body => {
      try {
        const credentials = JSON.parse(body);
        if (credentials.username === CONFIG.username && credentials.password === CONFIG.password) {
          const token = crypto.randomBytes(24).toString('hex');
          ACTIVE_SESSIONS.add(token);
          
          // Secure cookies session header
          res.writeHead(200, {
            'Set-Cookie': `SessionToken=${token}; Path=/; HttpOnly; SameSite=Strict`,
            'Content-Type': 'application/json'
          });
          res.end(JSON.stringify({ success: true }));
        } else {
          sendJSON(res, 401, { error: "Invalid username or password" });
        }
      } catch (e) {
        sendJSON(res, 400, { error: "Bad request payload" });
      }
    });
    return;
  }

  // Check auth session
  if (pathname === '/api/check-auth' && req.method === 'GET') {
    if (isAuthenticated(req)) {
      return sendJSON(res, 200, { authenticated: true });
    } else {
      return sendJSON(res, 200, { authenticated: false });
    }
  }

  // Publishing post endpoint
  if (pathname === '/api/publish' && req.method === 'POST') {
    return handlePublish(req, res);
  }

  // Uploading photography endpoint
  if (pathname === '/api/upload-photo' && req.method === 'POST') {
    return handlePhotoUpload(req, res);
  }

  // Get categories endpoint
  if (pathname === '/api/categories' && req.method === 'GET') {
    return sendJSON(res, 200, {
      blogCategories: CONFIG.blogCategories || ["Technical SEO", "Web3 Scaling", "Growth Marketing", "Social Ads"],
      photoCategories: CONFIG.photoCategories || ["landscape", "street", "architecture", "portrait"]
    });
  }

  // Add custom category endpoint
  if (pathname === '/api/add-category' && req.method === 'POST') {
    if (!isAuthenticated(req)) {
      return sendJSON(res, 401, { error: "Unauthorized access" });
    }
    return getRequestBody(req).then(body => {
      try {
        const payload = JSON.parse(body);
        const { type, name } = payload;
        if (!type || !name) {
          return sendJSON(res, 400, { error: "Missing required fields" });
        }

        if (type === 'blog') {
          if (!CONFIG.blogCategories) CONFIG.blogCategories = ["Technical SEO", "Web3 Scaling", "Growth Marketing", "Social Ads"];
          if (!CONFIG.blogCategories.includes(name)) {
            CONFIG.blogCategories.push(name);
          }
        } else if (type === 'photo') {
          if (!CONFIG.photoCategories) CONFIG.photoCategories = ["landscape", "street", "architecture", "portrait"];
          const lowerName = name.toLowerCase().trim();
          if (!CONFIG.photoCategories.includes(lowerName)) {
            CONFIG.photoCategories.push(lowerName);
          }
        }

        fs.writeFileSync(configPath, JSON.stringify(CONFIG, null, 2), 'utf8');
        return sendJSON(res, 200, { success: true });
      } catch (e) {
        return sendJSON(res, 500, { error: e.message });
      }
    });
  }

  // CV Upload endpoint
  if (pathname === '/api/upload-cv' && req.method === 'POST') {
    return handleCvUpload(req, res);
  }

  // Get page metadata endpoint
  if (pathname === '/api/get-page-meta' && req.method === 'GET') {
    return handleGetPageMeta(req, res, parsedUrl.searchParams);
  }

  // Update page metadata endpoint
  if (pathname === '/api/update-page-meta' && req.method === 'POST') {
    return handleUpdatePageMeta(req, res);
  }

  // Logout session
  if (pathname === '/api/logout') {
    const cookies = parseCookies(req);
    if (cookies.SessionToken) {
      ACTIVE_SESSIONS.delete(cookies.SessionToken);
    }
    res.writeHead(200, {
      'Set-Cookie': 'SessionToken=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly',
      'Content-Type': 'application/json'
    });
    return res.end(JSON.stringify({ success: true }));
  }

  // Route: /admin -> admin.html
  if (pathname === '/admin') {
    pathname = '/admin.html';
  }

  // Route: /blog -> blog.html
  if (pathname === '/blog') {
    pathname = '/blog.html';
  }

  // Route: /photography -> photography.html
  if (pathname === '/photography') {
    pathname = '/photography.html';
  }

  // Route: /contact -> contact.html
  if (pathname === '/contact') {
    pathname = '/contact.html';
  }

  // Static files server handler
  let filePath = path.join(__dirname, pathname);
  if (pathname === '/') {
    filePath = path.join(__dirname, 'index.html');
  }

  // Validate directory escaping
  const relative = path.relative(__dirname, filePath);
  const isSafe = relative && !relative.startsWith('..') && !path.isAbsolute(relative);
  if (pathname !== '/' && !isSafe) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('Access Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Try appending .html fallback
      const fallbackPath = filePath + '.html';
      fs.stat(fallbackPath, (errFallback, statsFallback) => {
        if (!errFallback && statsFallback.isFile()) {
          streamFile(fallbackPath, res);
        } else {
          res.writeHead(404, { 'Content-Type': 'text/html' });
          res.end('<h1>404 Not Found</h1><p>Requested file could not be located on Mahabub Esan portfolio server.</p>');
        }
      });
    } else {
      streamFile(filePath, res);
    }
  });
});

function streamFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
  readStream.on('error', err => {
    console.error("Stream error serving " + filePath, err);
  });
}

// Start HTTP Listener
const port = CONFIG.port || 3000;
server.listen(port, () => {
  console.log(`=======================================================`);
  console.log(` Mahabub Esan Portfolio Blog Backend running successfully`);
  console.log(` Port: ${port}`);
  console.log(` Admin URL: http://localhost:${port}/admin`);
  console.log(` Default Credentials (editable in config.json):`);
  console.log(`   Username: ${CONFIG.username}`);
  console.log(`   Password: ${CONFIG.password}`);
  console.log(`=======================================================`);
});
