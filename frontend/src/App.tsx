import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  FileUser,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { StatusCard } from "./components/StatusCard";
import { getHealth } from "./services/api";
import type { HealthResponse, ServiceState } from "./types";

export default function App() {
  const [apiState, setApiState] = useState<ServiceState>("checking");
  const [dbState, setDbState] = useState<ServiceState>("checking");
  const [message, setMessage] = useState("Connecting to CareerPilot services...");
  const [lastChecked, setLastChecked] = useState<string>("Not checked yet");

  const checkServices = useCallback(async () => {
    setApiState("checking");
    setDbState("checking");
    setMessage("Checking backend and database...");

    try {
      const health: HealthResponse = await getHealth();
      setApiState("online");
      setDbState(health.database === "connected" ? "online" : "offline");
      setMessage(
        health.status === "ok"
          ? "Your development environment is ready."
          : "The API is running, but the database needs attention.",
      );
    } catch {
      setApiState("offline");
      setDbState("offline");
      setMessage("Backend unavailable. Start FastAPI and PostgreSQL, then retry.");
    } finally {
      setLastChecked(new Date().toLocaleTimeString());
    }
  }, []);

  useEffect(() => {
    void checkServices();
  }, [checkServices]);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Sparkles size={20} /></div>
          <div>
            <strong>CareerPilot</strong>
            <span>AI CAREER INTELLIGENCE</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <a className="nav-item active" href="#overview"><Compass size={17} /> Overview</a>
          <a className="nav-item disabled" href="#profile"><FileUser size={17} /> Candidate profile</a>
          <a className="nav-item disabled" href="#opportunities"><BriefcaseBusiness size={17} /> Opportunities</a>
          <a className="nav-item disabled" href="#matching"><Target size={17} /> Match insights</a>
        </nav>

        <div className="sidebar-footer">
          <span className="avatar">CP</span>
          <div><strong>Local workspace</strong><span>Development mode</span></div>
        </div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <span>Workspace / Overview</span>
          <span className="environment-tag">LOCAL DEVELOPMENT</span>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">YOUR CAREER, WITH MORE CLARITY</div>
              <h1>Build your next opportunity.</h1>
              <p className="subtitle">
                Discover relevant roles, understand your fit, and make informed career moves.
              </p>
            </div>
            <div className="hero-icon"><Sparkles size={27} /></div>
          </div>

          <section className="notice">
            <div className="notice-icon"><Activity size={18} /></div>
            <div className="notice-copy">
              <strong>Development environment</strong>
              <span>{message}</span>
              <small>Last checked: {lastChecked}</small>
            </div>
            <button className="refresh-button" onClick={() => void checkServices()}>
              <RefreshCw size={15} /> Check services
            </button>
          </section>

          <div className="section-heading">
            <div><h2>System health</h2><p>Live checks from your local development environment.</p></div>
          </div>

          <div className="status-grid">
            <StatusCard
              title="FastAPI backend"
              description="REST API and application services"
              state={apiState}
              kind="api"
            />
            <StatusCard
              title="PostgreSQL database"
              description="Persistent application storage"
              state={dbState}
              kind="database"
            />
          </div>

          <div className="section-heading roadmap-heading">
            <div><h2>Coming next</h2><p>Our first product capabilities.</p></div>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon blue"><FileUser size={19} /></div>
              <span className="feature-step">01 / PROFILE</span>
              <h3>Candidate intelligence</h3>
              <p>Turn your resume into a structured, editable skills and experience profile.</p>
              <span className="coming-soon">NEXT MILESTONE</span>
            </article>
            <article className="feature-card">
              <div className="feature-icon violet"><Compass size={19} /></div>
              <span className="feature-step">02 / DISCOVERY</span>
              <h3>Opportunity discovery</h3>
              <p>Bring together your existing HR contacts and opportunities from public sources.</p>
              <span className="coming-soon">PLANNED</span>
            </article>
            <article className="feature-card">
              <div className="feature-icon green"><Target size={19} /></div>
              <span className="feature-step">03 / MATCHING</span>
              <h3>Explainable matching</h3>
              <p>Understand skill overlap, eligibility, relevance, and gaps for each opportunity.</p>
              <span className="coming-soon">PLANNED</span>
            </article>
          </div>

          <footer className="footer">
            <span>CareerPilot AI · Milestone 1</span>
            <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noreferrer">
              Open API documentation <ArrowUpRight size={13} />
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
