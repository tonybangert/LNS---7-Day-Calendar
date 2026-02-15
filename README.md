# Chronicle Illinois — What's Happening This Week

A 7-day community event calendar generator for [Chronicle Illinois](https://chronicleillinois.com/). Select a county, hit generate, and get a copy-paste-ready event calendar powered by AI web search.

## Coverage Area

14 Illinois counties across 3 regions:

- **Chicagoland & Northern Illinois**: Cook, DeKalb, DuPage, Kane, Kendall, Lake, McHenry, Winnebago
- **Central Illinois**: McLean, Peoria, Tazewell, Woodford
- **Metro East (St. Louis Area)**: Madison, St. Clair

## Tech Stack

- **Frontend**: React 18 + Vite
- **AI**: Anthropic Claude API with web search
- **Styling**: Custom CSS (no framework dependencies)

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/) with web search enabled

### Install & Run

```bash
git clone <your-repo-url>
cd chronicle-event-calendar
npm install
npm run dev
```

Open http://localhost:3000, enter your API key, select a county, and generate.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
chronicle-event-calendar/
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration
├── package.json
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Main application component
│   ├── data/
│   │   └── counties.js     # County data (names, regions, zips, cities)
│   ├── services/
│   │   └── eventSearch.js  # Anthropic API integration
│   ├── styles/
│   │   └── app.css         # All styles
│   └── utils/
│       └── prompts.js      # Prompt templates and date utilities
└── README.md
```

## Roadmap

- [ ] Add memory/learning — save which sources work best per county
- [ ] Add a backend proxy to secure the API key
- [ ] Support custom event source URLs per county
- [ ] Export to Google Docs format
- [ ] Scheduled weekly generation with email delivery
- [ ] Editor feedback loop (mark events as verified/invalid)

## Notes

- This tool is designed for **editorial use** — a human editor should always review the output before publishing.
- Events flagged with a yellow "VERIFY" badge have medium confidence and should be double-checked.
- The AI searches the open web; events only posted on Facebook or private groups may not appear.

## License

Private — Chronicle Media internal tool.
