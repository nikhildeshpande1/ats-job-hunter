const defaultQueries = [
    {
        name: "L7-ATS",
        query: '("Product Manager" OR "Senior Product Manager" OR "Principal Product Manager" OR "Staff Product Manager" OR "Senior Staff Product Manager" OR "Director of Product" OR "Director Product Management" OR "Vice President Product" OR "VP Product" OR "VP of Product" OR "Head of Product") ("United States" OR "Remote") (site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com OR site:jobs.jobvite.com OR site:recruiting.ultipro.com OR site:apply.workable.com) -inurl:jobs.lever.co/company -inurl:boards.greenhouse.io/company -Australia -Sydney -Melbourne -Brisbane -India -Bengaluru -Canada -Toronto'
    },
    {
        name: "L7-Non ATS",
        query: '("Product Manager" OR "Senior Product Manager" OR "Principal Product Manager" OR "Staff Product Manager" OR "Director of Product" OR "VP Product" OR "Head of Product") ("United States" OR "Remote") (site:careers.google.com OR site:jobs.netflix.com OR site:careers.microsoft.com OR site:jobs.apple.com OR site:metacareers.com OR site:nvidia.wd5.myworkdayjobs.com OR site:salesforce.wd1.myworkdayjobs.com OR site:oracle.taleo.net OR site:adobe.wd5.myworkdayjobs.com) -levels.fyi -glassdoor -indeed -linkedin -Australia -India -Canada -UK'
    },
    {
        name: "VP/Director",
        query: '("Vice President Product" OR "VP Product" OR "VP of Product" OR "Vice President of Product" OR "Director of Product" OR "Director Product Management" OR "Director, Product" OR "Product Director" OR "Head of Product" OR "Chief Product Officer" OR "CPO" OR "Senior Director Product" OR "Senior Director of Product" OR "Executive Director Product" OR "SVP Product" OR "Senior Vice President Product") ("United States" OR "Remote") (site:jobs.lever.co OR site:boards.greenhouse.io OR site:ashbyhq.com OR site:jobs.jobvite.com OR site:recruiting.ultipro.com OR site:apply.workable.com OR site:careers.google.com OR site:jobs.netflix.com OR site:careers.microsoft.com OR site:jobs.apple.com OR site:metacareers.com OR site:salesforce.wd1.myworkdayjobs.com OR site:oracle.taleo.net OR site:adobe.wd5.myworkdayjobs.com OR site:nvidia.wd5.myworkdayjobs.com OR site:careers.servicenow.com) -inurl:jobs.lever.co/company -inurl:boards.greenhouse.io/company -Australia -Sydney -India -Canada'
    },
    {
        name: "Today's Match",
        query: '',
        isTodaysMatch: true
    },
    {
        name: "Resume Match",
        query: '',
        isResumeMatch: true
    },
    {
        name: "Magic Jobs",
        query: '',
        isMagic: true
    }
];

function loadQueries() {
    const saved = localStorage.getItem('jobQueries');
    return saved ? JSON.parse(saved) : defaultQueries;
}

function saveQueries(queries) {
    localStorage.setItem('jobQueries', JSON.stringify(queries));
}

function loadResume() {
    return localStorage.getItem('userResume') || '';
}

function saveResume(resume) {
    localStorage.setItem('userResume', resume);
}
