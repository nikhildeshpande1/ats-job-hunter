# 🎯 ATS Job Hunter

A smart job search tool that aggregates Product Manager positions from ATS (Applicant Tracking Systems) platforms using customized Google searches and AI-powered resume matching.

## Features

- **🔍 Smart Search Queries**: Pre-configured Google search operators targeting major ATS platforms (Lever, Greenhouse, Ashby, Workable, etc.)
- **📄 Resume Matching**: Upload your resume to get personalized job recommendations based on your skills and experience
- **🎯 Today's Match**: Daily job recommendations filtered to the most recent postings
- **✨ Magic Jobs**: Targets trending companies in AI, fintech, dev tools, and defense tech
- **⏰ Rate Limiting**: Built-in 6-hour cooldown between searches to avoid overuse
- **🎨 Clean UI**: Modern, responsive interface with tab-based navigation

## Tech Stack

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js + Express
- **Scraper**: Python 3 (stdlib only)
- **Storage**: LocalStorage for user preferences and resume

## Prerequisites

- Node.js (v14 or higher)
- Python 3
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/nikhildeshpande1/ats-job-hunter.git
cd ats-job-hunter
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure environment variables:
```bash
cp .env.example .env
# Edit .env to change PORT if needed (default: 3000)
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. **First-time setup**:
   - Click the ⚙️ settings button
   - Paste your resume in the text area
   - Save settings

4. **Search for jobs**:
   - Select a tab (L7-ATS, L7-Non ATS, VP/Director, etc.)
   - Click "View Jobs on Google"
   - Browse and apply directly through company ATS systems

## Search Categories

| Category | Description |
|----------|-------------|
| **L7-ATS** | Senior PM roles on major ATS platforms |
| **L7-Non ATS** | Senior PM roles at big tech companies (Google, Meta, Apple, etc.) |
| **VP/Director** | Executive and director-level product roles |
| **Today's Match** | Jobs from today matching your resume |
| **Resume Match** | All jobs matching your resume keywords |
| **Magic Jobs** | Trending companies with high growth potential |

## How It Works

1. **Custom Google Queries**: Uses advanced Google search operators to filter jobs by:
   - Job titles (Product Manager, Senior PM, etc.)
   - Location (US & Remote)
   - ATS platforms
   - Recency (last 3-7 days)

2. **Resume Parsing**: Extracts skills and titles from your resume to build personalized search queries

3. **Web Scraping**: Python scraper parses Google results to extract job listings with titles, companies, and URLs

## Limitations

- **Google Rate Limiting**: Google may block automated searches. The app includes client-side rate limiting (6-hour cooldown) to minimize this risk.
- **Scraping Reliability**: Web scraping is fragile and may break if Google changes their HTML structure.
- **No Direct APIs**: This tool uses Google search rather than direct job board APIs for broader coverage.
- **Resume Storage**: Resume is stored in browser LocalStorage only (not on server).

## Configuration

You can customize search queries in the settings:
1. Click the ⚙️ button
2. Edit the query for each tab
3. Save changes

Default queries target US-based and remote positions. Modify queries to match your location or preferences.

## Security

- Uses `execFile()` instead of `exec()` to prevent command injection
- Input validation on all server endpoints
- No sensitive data stored on server
- Resume data stays in browser LocalStorage

## Future Improvements

- [ ] Add automated tests
- [ ] Implement server-side rate limiting
- [ ] Add more ATS platforms
- [ ] Email notifications for new matches
- [ ] Job application tracking
- [ ] Better error handling and logging

## License

MIT License - see [LICENSE](LICENSE) file for details

## Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to open an issue or submit a pull request.

## Author

Nikhil Deshpande
- GitHub: [@nikhildeshpande1](https://github.com/nikhildeshpande1)

---

**Note**: This tool is for personal job search assistance only. Please respect Google's Terms of Service and rate limits when using this application.
