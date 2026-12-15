import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { portfolioLinks } from "@/config/portfolio";
import { Button } from "@/components/ui/button";
import KineticProjectGallery, { type ProjectSlide } from "@/components/KineticProjectGallery";

const mingtoTechnologies = ["React", "TypeScript", "Vite", "PostgreSQL", "REST APIs", "Vercel"];
const stockTechnologies = ["Python", "Streamlit", "SQLite", "yfinance", "SEC & IR data", "pytest"];

const mingtoSlides: ProjectSlide[] = [
  {
    "id": "home",
    "navLabel": "Home",
    "title": "Your life. Your own orbit.",
    "address": "MINGTO HK / Home",
    "detail": "BaZi and Zi Wei through a contemporary Hong Kong lens. The orbital illustration introduces the reading experience.",
    "src": "/projects/mingto/home.webp",
    "preview": "/projects/mingto/home-960.webp",
    "alt": "Ivory homepage with Chinese serif lettering, a vermilion headline and orbital illustration",
    "width": 1901,
    "height": 898
  },
  {
    "id": "zodiac",
    "navLabel": "Zodiac",
    "title": "A reading from one date",
    "address": "MINGTO HK / Zodiac",
    "detail": "A date entry leads to a zodiac reading and an optional deeper chart.",
    "src": "/projects/mingto/zodiac.webp",
    "preview": "/projects/mingto/zodiac-960.webp",
    "alt": "Date entry above a forest-green zodiac reading with a dragon emblem",
    "width": 1897,
    "height": 897
  },
  {
    "id": "portrait",
    "navLabel": "Four pillars",
    "title": "A portrait in time",
    "address": "MINGTO HK / Four pillars",
    "detail": "A fictional example pairs the four pillars and five-element distribution with a short Cantonese interpretation.",
    "src": "/projects/mingto/portrait.webp",
    "preview": "/projects/mingto/portrait-960.webp",
    "alt": "Four-column birth chart, five-element chart and personalised reading in Cantonese",
    "width": 1901,
    "height": 900
  },
  {
    "id": "today",
    "navLabel": "Today",
    "title": "Five elements in everyday life",
    "address": "MINGTO HK / Today",
    "detail": "A daily reading brings an element, a concrete suggestion and two practical prompts into one view.",
    "src": "/projects/mingto/today.webp",
    "preview": "/projects/mingto/today-960.webp",
    "alt": "Metal element beside daily guidance and two Cantonese reflection prompts",
    "width": 1898,
    "height": 902
  },
  {
    "id": "temple",
    "navLabel": "Temple",
    "title": "Explore the temple courtyard",
    "address": "MINGTO HK / Temple",
    "detail": "Numbered locations, an inset map and navigation controls guide a visit through a three-dimensional temple.",
    "src": "/projects/mingto/temple.webp",
    "preview": "/projects/mingto/temple-960.webp",
    "alt": "Interactive 3D Chinese temple courtyard with numbered waypoints and a map",
    "width": 1894,
    "height": 898
  }
];

const stockEvidence = [
  { label: "Research", tone: "blue", text: "Market data, news, and filings are assembled into a repeatable workflow with explicit source handling and saved analysis." },
  { label: "Decision logic", tone: "purple", text: "Scoring and validation logic keep technical and research signals explainable through bull, base, and bear framing." },
  { label: "Engineering", tone: "green", text: "A tested Python pipeline, SQLite persistence, and Streamlit interface support monitoring, reports, and a research journal." },
] as const;

const stockSlides: ProjectSlide[] = [
  {
    id: "overview",
    navLabel: "Overview",
    address: "Stock Thesis Monitor / Overview",
    title: "Monitoring overview",
    detail: "Choose a company to investigate from watchlist, portfolio and signal summaries.",
    src: "/projects/stock-thesis-monitor/stock-thesis-monitor-overview.png",
    alt: "Stock Thesis Monitor overview showing watchlist, portfolio, and research signals",
    width: 1825,
    height: 904,
  },
  {
    id: "news",
    navLabel: "News",
    address: "Stock Thesis Monitor / News",
    title: "News and filings",
    detail: "Trace a story to its source. The pipeline weights sources and groups duplicate coverage.",
    src: "/projects/stock-thesis-monitor/stock-thesis-monitor-news.png",
    alt: "Stock Thesis Monitor news view showing aggregated and weighted research sources",
    width: 1824,
    height: 901,
  },
  {
    id: "research",
    navLabel: "Research",
    address: "Stock Thesis Monitor / Research",
    title: "Explainable research",
    detail: "Compare bull, base and bear interpretations, then save the thesis to the research journal.",
    src: "/projects/stock-thesis-monitor/stock-thesis-monitor-research.png",
    alt: "Stock Thesis Monitor research view showing explainable bull, base, and bear analysis",
    width: 1828,
    height: 905,
  },
];

export default function FeaturedProjects() {
  const [activeMingtoSlide, setActiveMingtoSlide] = useState("home");
  const [activeStockSlide, setActiveStockSlide] = useState("overview");

  return (
    <div id="product" tabIndex={-1} className="scroll-mt-20">
      <section aria-labelledby="product-title" className="project-section mingto-showcase section-grid relative overflow-hidden py-20 sm:py-28" data-gallery-active={activeMingtoSlide}>
        <div className="section-glow project-section__glow" aria-hidden="true" />
        <div className="container relative mx-auto px-4">
          <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div data-project-intro className="max-w-3xl">
              <p className="section-kicker text-skillBlue">Independent product · Hong Kong</p>
              <h2 id="product-title" tabIndex={-1} className="section-heading section-heading--project mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"><span lang="zh-HK" className="mingto-mark">命途</span> MINGTO HK</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Explore BaZi and Zi Wei through Cantonese readings, daily reflections and a navigable 3D temple.
              </p>
            </div>
            <span className="status-chip status-chip--orange">In Development</span>
          </div>

          <article className="project-case">
            <div className="project-overview">
              <KineticProjectGallery galleryId="mingto" label="MINGTO HK" slides={mingtoSlides} onActiveChange={setActiveMingtoSlide} />
              <div className="project-narrative">
                <div className="project-detail">
                  <p className="project-detail__label">Product approach</p>
                  <p>Start with one date or explore a sample chart. The reading pairs each interpretation with its underlying pillars and elements.</p>
                </div>
                <div className="project-detail mt-6">
                  <p className="project-detail__label">My role</p>
                  <p>I connected the React reading flows to REST APIs and PostgreSQL-backed reports, built interactive visualisations and configured deployment on Vercel.</p>
                </div>
                <ProjectTechnology label="MINGTO technology stack" technologies={mingtoTechnologies} />
                {(portfolioLinks.mingtoLive || portfolioLinks.mingtoRepository) && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {portfolioLinks.mingtoLive && <Button asChild><a href={portfolioLinks.mingtoLive} target="_blank" rel="noreferrer">Live demo <ExternalLink aria-hidden="true" /></a></Button>}
                    {portfolioLinks.mingtoRepository && <Button asChild variant="outline"><a href={portfolioLinks.mingtoRepository} target="_blank" rel="noreferrer">Source code <Github aria-hidden="true" /></a></Button>}
                  </div>
                )}
              </div>


            </div>

          </article>
        </div>
      </section>

      <section id="stock-monitor" tabIndex={-1} aria-labelledby="stock-project-title" className="project-section project-section--stock scroll-mt-20 section-grid relative overflow-hidden border-y py-20 sm:py-28" data-gallery-active={activeStockSlide}>
        <div className="section-glow project-section__glow" aria-hidden="true" />
        <div className="container relative mx-auto px-4">
          <div data-project-intro className="mb-12 max-w-3xl">
            <p className="section-kicker text-skillPurple">Independent software · Financial research</p>
            <h2 id="stock-project-title" tabIndex={-1} className="section-heading section-heading--stock mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"><span className="heading-accent heading-accent--blue">Stock Thesis</span> Monitor</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Follow a stock thesis from the first market signal through source-weighted news to a saved research decision.
            </p>
          </div>

          <article className="project-case">
            <div className="project-overview">
              <div className="project-narrative project-narrative--stock">
                <div className="project-detail">
                  <p className="project-detail__label">Purpose</p>
                  <p>When several outlets cover one event, how much new evidence does it add to a stock thesis? The monitor brings price signals, filings and news into one research workflow.</p>
                </div>
                <div className="project-detail mt-6">
                  <p className="project-detail__label">My role</p>
                  <p>I designed the research workflow and built the Python ingestion, scoring and validation pipeline, SQLite storage, pytest tests and Streamlit interface.</p>
                </div>
                <ProjectTechnology label="Stock Thesis Monitor technology stack" technologies={stockTechnologies} />
              </div>

              <KineticProjectGallery galleryId="stock-thesis" label="Stock Thesis Monitor" slides={stockSlides} onActiveChange={setActiveStockSlide} />
            </div>
            <ProjectEvidence items={stockEvidence} />
          </article>
        </div>
      </section>
    </div>
  );
}

function ProjectTechnology({ label, technologies }: { label: string; technologies: string[] }) {
  return (
    <div className="mt-7">
      <p className="project-detail__label">Technology</p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label={label}>
        {technologies.map((technology) => <li key={technology} className="surface-chip">{technology}</li>)}
      </ul>
    </div>
  );
}

function ProjectEvidence({ items }: { items: ReadonlyArray<{ label: string; tone: string; text: string }> }) {
  return (
    <div className="evidence-grid project-evidence">
      {items.map((item) => <section key={item.label} className={`evidence-card evidence-card--${item.tone}`}><h3>{item.label}</h3><p>{item.text}</p></section>)}
    </div>
  );
}
