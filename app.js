let queries = loadQueries();
let currentTab = 0;

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    refreshJobs();
});

function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach((btn, idx) => {
        btn.textContent = queries[idx].name;
        btn.addEventListener('click', () => switchTab(idx));
    });
}

function switchTab(tabIndex) {
    currentTab = tabIndex;
    document.querySelectorAll('.tab-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', idx === tabIndex);
    });
    refreshJobs();
}

function refreshJobs() {
    const query = queries[currentTab];
    const container = document.querySelector('.jobs-container');
    
    if (query.isMagic) {
        showMagicJobs(container);
    } else if (query.isResumeMatch) {
        showResumeMatch(container);
    } else if (query.isTodaysMatch) {
        showTodaysMatch(container);
    } else {
        showGoogleSearch(container, query.query);
    }
}

function showTodaysMatch(container) {
    const resume = loadResume();
    
    if (!resume) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white;">
                <div style="font-size: 48px; margin-bottom: 20px;">🎯</div>
                <h2 style="margin-bottom: 15px; font-size: 24px;">Today's Best Match</h2>
                <p style="margin-bottom: 25px; font-size: 16px; opacity: 0.9;">Add your resume to find today's best matching jobs</p>
                <button onclick="openSettings()" style="padding: 12px 30px; background: white; color: #667eea; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer;">Add Resume</button>
            </div>
        `;
        return;
    }
    
    const keywords = extractResumeKeywords(resume);
    const todaysQuery = buildTodaysMatchQuery(keywords);
    showGoogleSearch(container, todaysQuery);
}

function buildTodaysMatchQuery(keywords) {
    const titles = keywords.titles.length > 0 
        ? keywords.titles.map(t => `"${t}"`).join(' OR ')
        : '"Product Manager" OR "Senior Product Manager" OR "Principal Product Manager"';
    
    const skills = keywords.skills.length > 0
        ? '(' + keywords.skills.slice(0, 3).map(s => `"${s}"`).join(' OR ') + ')'
        : '';
    
    const sites = '(site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com OR site:jobs.jobvite.com OR site:recruiting.ultipro.com OR site:apply.workable.com)';
    
    return `(${titles}) ${skills} ("United States" OR "Remote") ${sites}`;
}

function showResumeMatch(container) {
    const resume = loadResume();
    
    if (!resume) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white;">
                <div style="font-size: 48px; margin-bottom: 20px;">📄</div>
                <h2 style="margin-bottom: 15px; font-size: 24px;">Resume Match</h2>
                <p style="margin-bottom: 25px; font-size: 16px; opacity: 0.9;">Add your resume in settings to find jobs matching your skills</p>
                <button onclick="openSettings()" style="padding: 12px 30px; background: white; color: #667eea; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer;">Add Resume</button>
            </div>
        `;
        return;
    }
    
    const keywords = extractResumeKeywords(resume);
    const searchQuery = buildResumeMatchQuery(keywords);
    showGoogleSearch(container, searchQuery);
}

function extractResumeKeywords(resume) {
    const text = resume.toLowerCase();
    
    // Extract skills
    const skills = [];
    const skillKeywords = ['ai', 'ml', 'machine learning', 'platform', 'infrastructure', 'b2b', 'saas', 'cloud', 'data', 'api', 'mobile', 'analytics', 'growth', 'marketplace', 'fintech', 'payments', 'security', 'devtools', 'developer tools', 'enterprise', 'consumer'];
    
    skillKeywords.forEach(skill => {
        if (text.includes(skill)) {
            skills.push(skill);
        }
    });
    
    // Extract job titles
    const titles = [];
    const titleKeywords = ['senior product manager', 'product manager', 'principal product manager', 'staff product manager', 'director'];
    
    titleKeywords.forEach(title => {
        if (text.includes(title)) {
            titles.push(title);
        }
    });
    
    return { skills: skills.slice(0, 5), titles: titles.slice(0, 3) };
}

function buildResumeMatchQuery(keywords) {
    const titles = keywords.titles.length > 0 
        ? keywords.titles.map(t => `"${t}"`).join(' OR ')
        : '"Product Manager" OR "Senior Product Manager"';
    
    const skills = keywords.skills.length > 0
        ? '(' + keywords.skills.map(s => `"${s}"`).join(' OR ') + ')'
        : '';
    
    const sites = 'site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com OR site:jobs.jobvite.com OR site:recruiting.ultipro.com OR site:apply.workable.com';
    
    return `(${titles}) ${skills} ("United States" OR "Remote") (${sites})`;
}

function showGoogleSearch(container, query) {
    // Use today filter for Today's Match tab, otherwise use user's selected filter
    const isTodaysMatch = queries[currentTab].isTodaysMatch;
    const timeFilter = isTodaysMatch ? 'qdr:d' : (localStorage.getItem('timeFilter') || 'qdr:w');
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbs=${timeFilter},sbd:1&num=50`;
    
    // Check last search time
    const lastSearch = localStorage.getItem('lastSearchTime');
    const now = Date.now();
    const hoursSinceLastSearch = lastSearch ? (now - parseInt(lastSearch)) / (1000 * 60 * 60) : 999;
    
    // Extract key terms for display
    const displayQuery = query.substring(0, 200) + (query.length > 200 ? '...' : '');
    
    const timeFilterLabel = isTodaysMatch ? 'today' : (timeFilter === 'qdr:d3' ? '3 days' : '7 days');
    
    container.innerHTML = `
        <div style="background: white; border: 2px solid #667eea; border-radius: 12px; padding: 30px; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 40px;">🎯</div>
                    <div>
                        <h3 style="margin: 0 0 5px 0; font-size: 22px; color: #333;">${queries[currentTab].name}</h3>
                        <p style="margin: 0; color: #666; font-size: 14px;">Last ${timeFilterLabel} • US & Remote</p>
                    </div>
                </div>
                <div style="text-align: right;">
                    <p style="margin: 0; font-size: 13px; color: ${hoursSinceLastSearch < 6 ? '#e74c3c' : '#28a745'}; font-weight: 600;">
                        ${hoursSinceLastSearch < 6 ? '⚠️ Wait ' + Math.ceil(6 - hoursSinceLastSearch) + 'h' : '✓ Ready to search'}
                    </p>
                    <p style="margin: 5px 0 0 0; font-size: 12px; color: #999;">Limit: 2x per day</p>
                </div>
            </div>
            
            ${!isTodaysMatch ? `
            <div style="margin-bottom: 15px;">
                <label style="font-size: 14px; color: #666; margin-right: 10px;">Time Filter:</label>
                <select onchange="changeTimeFilter(this.value)" style="padding: 8px 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; cursor: pointer;">
                    <option value="qdr:d3" ${timeFilter === 'qdr:d3' ? 'selected' : ''}>Last 3 days</option>
                    <option value="qdr:w" ${timeFilter === 'qdr:w' ? 'selected' : ''}>Last 7 days</option>
                </select>
            </div>
            ` : ''}
            
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; font-family: monospace; font-size: 12px; color: #666; max-height: 100px; overflow-y: auto;">
                ${displayQuery}
            </div>
            
            <a href="${searchUrl}" target="_blank" onclick="localStorage.setItem('lastSearchTime', Date.now())" style="display: inline-block; padding: 15px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: 600; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
                🚀 View Jobs on Google
            </a>
            
            <p style="margin-top: 15px; font-size: 13px; color: #999;">
                💡 Tip: Results are automatically filtered to last ${timeFilterLabel}
            </p>
        </div>
        
        <div style="background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); border-radius: 12px; padding: 40px; text-align: center;">
            <div style="font-size: 60px; margin-bottom: 20px;">⚡</div>
            <h3 style="color: #333; margin-bottom: 15px;">Quick Apply Strategy</h3>
            <div style="max-width: 600px; margin: 0 auto; text-align: left; color: #555; line-height: 1.8;">
                <p>✓ Click the button above to see all matching jobs</p>
                <p>✓ Jobs are filtered to last ${timeFilterLabel} automatically</p>
                <p>✓ Apply directly through company ATS systems</p>
                <p>✓ Be among the first applicants for best results</p>
            </div>
        </div>
    `;
}

function changeTimeFilter(value) {
    localStorage.setItem('timeFilter', value);
    refreshJobs();
}

async function showMagicJobs(container) {
    const resume = loadResume();
    
    if (!resume) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; color: white;">
                <div style="font-size: 48px; margin-bottom: 20px;">✨</div>
                <h2 style="margin-bottom: 15px; font-size: 24px;">Magic Jobs Powered by AI</h2>
                <p style="margin-bottom: 25px; font-size: 16px; opacity: 0.9;">Add your resume in settings to get AI-powered job recommendations</p>
                <button onclick="openSettings()" style="padding: 12px 30px; background: white; color: #667eea; border: none; border-radius: 6px; font-size: 16px; font-weight: 600; cursor: pointer;">Add Resume</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 36px; margin-bottom: 20px;">🔮</div>
            <p style="font-size: 18px; color: #666; margin-bottom: 20px;">Finding jobs at trending companies...</p>
            <div class="spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid #667eea; border-radius: 50%; width: 50px; height: 50px; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
    `;
    
    // Get trending companies (fallback to curated list since no free API exists)
    const trendingCompanies = await getTrendingCompanies();
    const keywords = extractResumeKeywords(resume);
    const magicQuery = buildMagicJobsQuery(keywords, trendingCompanies);
    
    showGoogleSearch(container, magicQuery);
}

async function getTrendingCompanies() {
    // Hot companies as of October 2025 - high growth, recent funding, or major news
    const hotCompanies = [
        // AI Leaders (massive growth)
        'openai', 'anthropic', 'perplexity', 'xai', 'mistral', 'cohere', 'character.ai',
        // AI Infrastructure
        'databricks', 'snowflake', 'scale.ai', 'huggingface', 'together.ai', 'replicate',
        // Fintech (strong hiring)
        'stripe', 'ramp', 'brex', 'plaid', 'rippling', 'mercury', 'deel', 'remote',
        // Dev Tools (high growth)
        'vercel', 'retool', 'linear', 'notion', 'figma', 'cursor', 'replit',
        // Defense Tech (major contracts)
        'anduril', 'palantir', 'shield.ai', 'epirus',
        // Enterprise AI
        'servicenow', 'salesforce', 'workday', 'atlassian',
        // Hardware/Chips
        'nvidia', 'amd', 'cerebras', 'groq', 'tenstorrent',
        // Biotech/Health AI
        'tempus', 'devoted', 'cityblock', 'forward',
        // Other Hot Startups
        'spacex', 'relativity', 'varda', 'twelve', 'climeworks'
    ];
    
    return hotCompanies;
}

function buildMagicJobsQuery(keywords, companies) {
    const titles = keywords.titles.length > 0 
        ? keywords.titles.map(t => `"${t}"`).join(' OR ')
        : '"Product Manager" OR "Senior Product Manager" OR "Principal Product Manager"';
    
    const skills = keywords.skills.length > 0
        ? '(' + keywords.skills.map(s => `"${s}"`).join(' OR ') + ')'
        : '';
    
    const sites = '(site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com OR site:jobs.jobvite.com OR site:recruiting.ultipro.com OR site:apply.workable.com)';
    
    // Don't include company names in query - let ATS sites filter naturally
    return `(${titles}) ${skills} ("United States" OR "Remote") ${sites}`;
}

async function generateMagicJobs() {
    const resume = loadResume();
    const container = document.querySelector('.jobs-container');
    
    container.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div class="spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid #667eea; border-radius: 50%; width: 50px; height: 50px; animation: spin 1s linear infinite; margin: 0 auto 20px;"></div>
            <p style="font-size: 16px; color: #666;">AI is analyzing your resume and searching for perfect matches...</p>
        </div>
    `;
    
    try {
        const response = await fetch('/Users/nikhil/Documents/Generative AI Apps/Job hunting/magic-jobs.json');
        const cachedJobs = await response.json();
        displayMagicJobs(cachedJobs);
    } catch {
        // Generate new search query based on resume
        const searchQuery = await generateSearchQuery(resume);
        const searchUrl = `https://www.google.com/search?igu=1&q=${encodeURIComponent(searchQuery)}&tbs=qdr:w,sbd:1`;
        
        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 25px; border-radius: 12px; color: white; margin-bottom: 20px;">
                <h3 style="margin-bottom: 10px; font-size: 20px;">✨ AI-Generated Search Query</h3>
                <p style="font-size: 14px; opacity: 0.9; margin-bottom: 15px;">${searchQuery}</p>
                <div style="display: flex; gap: 10px;">
                    <button class="refresh-btn" onclick="refreshJobs()" style="background: white; color: #667eea;">🔄 Refresh</button>
                    <a href="${searchUrl}" target="_blank" class="refresh-btn" style="text-decoration: none; display: inline-block; background: white; color: #667eea;">🔍 Open in Google</a>
                </div>
            </div>
            <iframe src="${searchUrl}" style="width: 100%; height: 700px; border: 1px solid #ddd; border-radius: 8px;"></iframe>
        `;
    }
}

async function generateSearchQuery(resume) {
    // Extract key skills and roles from resume
    const keywords = extractKeywords(resume);
    return `("Product Manager" OR "Senior Product Manager" OR "Principal Product Manager") (${keywords.skills.join(' OR ')}) site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com`;
}

function extractKeywords(resume) {
    const skills = [];
    const commonSkills = ['AI', 'ML', 'Platform', 'Infrastructure', 'B2B', 'SaaS', 'Cloud', 'Data', 'API', 'Mobile'];
    
    commonSkills.forEach(skill => {
        if (resume.toLowerCase().includes(skill.toLowerCase())) {
            skills.push(skill);
        }
    });
    
    return { skills: skills.length > 0 ? skills : ['Product', 'Technology'] };
}

function displayMagicJobs(jobs) {
    const container = document.querySelector('.jobs-container');
    container.innerHTML = `
        <div style="margin-bottom: 20px;">
            <button class="refresh-btn" onclick="generateMagicJobs()">✨ Regenerate</button>
        </div>
        ${jobs.map(job => `
            <div class="job-card">
                <div class="job-title">${job.title}</div>
                <div class="job-company">${job.company}</div>
                <div class="job-snippet">${job.match}</div>
                <a href="${job.url}" target="_blank" class="job-link">Apply Now →</a>
            </div>
        `).join('')}
    `;
}

function openSettings() {
    const modal = document.getElementById('settingsModal');
    const configsDiv = document.getElementById('queryConfigs');
    const resumeField = document.getElementById('userResume');
    
    resumeField.value = loadResume();
    
    const editableQueries = queries.filter(q => !q.isMagic && !q.isResumeMatch && !q.isTodaysMatch);
    
    configsDiv.innerHTML = editableQueries.map((q, idx) => `
        <div class="query-config">
            <label>Tab ${idx + 1} Name:</label>
            <input type="text" id="name-${idx}" value="${q.name}">
            <label>Search Query:</label>
            <textarea id="query-${idx}">${q.query}</textarea>
        </div>
    `).join('');
    
    // Show Resume Match query preview
    const resume = loadResume();
    if (resume) {
        const keywords = extractResumeKeywords(resume);
        const resumeQuery = buildResumeMatchQuery(keywords);
        const todaysQuery = buildTodaysMatchQuery(keywords);
        configsDiv.innerHTML += `
            <div class="query-config" style="background: #f8f9fa; border: 2px solid #667eea;">
                <label>Today's Match (Auto-Generated - Posted Today)</label>
                <textarea readonly style="background: #fff; cursor: not-allowed;">${todaysQuery}</textarea>
                <p style="font-size: 12px; color: #666; margin-top: 5px;">Shows jobs posted TODAY matching your top 3 skills</p>
            </div>
            <div class="query-config" style="background: #f8f9fa; border: 2px solid #667eea;">
                <label>Resume Match (Auto-Generated)</label>
                <textarea readonly style="background: #fff; cursor: not-allowed;">${resumeQuery}</textarea>
                <p style="font-size: 12px; color: #666; margin-top: 5px;">This query is automatically generated from your resume keywords</p>
            </div>
        `;
    }
    
    modal.style.display = 'block';
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function saveSettings() {
    const resume = document.getElementById('userResume').value;
    saveResume(resume);
    
    const editableQueries = queries.filter(q => !q.isMagic && !q.isResumeMatch && !q.isTodaysMatch);
    const updatedQueries = editableQueries.map((q, idx) => ({
        name: document.getElementById(`name-${idx}`).value,
        query: document.getElementById(`query-${idx}`).value
    }));
    
    // Add back special tabs
    updatedQueries.push(queries.find(q => q.isTodaysMatch));
    updatedQueries.push(queries.find(q => q.isResumeMatch));
    updatedQueries.push(queries.find(q => q.isMagic));
    queries = updatedQueries;
    
    saveQueries(queries);
    initTabs();
    closeSettings();
    refreshJobs();
}

function resetToDefaults() {
    if (confirm('Reset all queries to defaults? Your resume will be kept.')) {
        localStorage.removeItem('jobQueries');
        queries = loadQueries();
        initTabs();
        closeSettings();
        refreshJobs();
    }
}

window.onclick = (e) => {
    const modal = document.getElementById('settingsModal');
    if (e.target === modal) closeSettings();
};
