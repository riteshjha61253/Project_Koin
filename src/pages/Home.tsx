import { useEffect } from "react";
import { fetchHoldings, fetchCapitalGains } from "../services/api";
import { useHarvestStore } from "../../store/useHarvestStore";
import PreHarvestCard from "../components/cards/PreHarvestCard";
import PostHarvestCard from "../components/cards/PostHarvestCard";
import HoldingsTable from "../components/table/HoldingsTable";

const Home = () => {
  const setHoldings = useHarvestStore((s) => s.setHoldings);
  const setCapitalGains = useHarvestStore((s) => s.setCapitalGains);

  useEffect(() => {
    fetchHoldings().then(setHoldings);
    fetchCapitalGains().then(setCapitalGains);
  }, [setHoldings, setCapitalGains]);

  return (
    <div className="page">
      <header className="page-header">
        <div className="header-inner">
          <div className="logo-wrap">
            <span className="logo-icon">◈</span>
            <span className="logo-text">KoinX</span>
          </div>
          <nav className="header-nav">
            <a href="#" className="nav-link active">Tax Loss Harvesting</a>
          </nav>
        </div>
      </header>

      <main className="page-main">
        <div className="page-title-wrap">
          <h1 className="page-title">Tax Loss Harvesting</h1>
          <div className="info-banner">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="#60A5FA" strokeWidth="1.5" />
              <path d="M8 7v4M8 5v.5" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>
              Important: Tax-loss harvesting involves selling assets at a loss
              to offset capital gains taxes. Consult a tax advisor before making
              decisions.
            </span>
          </div>
        </div>

        <div className="cards-row">
          <PreHarvestCard />
          <PostHarvestCard />
        </div>

        <HoldingsTable />
      </main>
    </div>
  );
};

export default Home;