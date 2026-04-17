import React from "react";
import { useHarvestStore } from "../../../store/useHarvestStore";
import { formatCurrency } from "../../utils/calculations";
import { CardSkeleton } from "../common/Skeleton";

const PreHarvestCard: React.FC = () => {
  const { capitalGains, loadingGains } = useHarvestStore();

  if (loadingGains || !capitalGains) return <CardSkeleton />;

  const stcgNet = capitalGains.stcg.profits - capitalGains.stcg.losses;
  const ltcgNet = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
  const total = stcgNet + ltcgNet;

  return (
    <div className="harvest-card card-dark">
      <h2 className="card-title">Pre Harvesting</h2>

      <div className="gains-grid">
        <div />
        <div>Short-term</div>
        <div>Long-term</div>

        <div>Profits</div>
        <div className="val-green">
          {formatCurrency(capitalGains.stcg.profits)}
        </div>
        <div className="val-green">
          {formatCurrency(capitalGains.ltcg.profits)}
        </div>

        <div>Losses</div>
        <div className="val-red">
          {formatCurrency(capitalGains.stcg.losses)}
        </div>
        <div className="val-red">
          {formatCurrency(capitalGains.ltcg.losses)}
        </div>

        <div>Net Capital Gains</div>
        <div className={stcgNet < 0 ? "val-red" : "val-green"}>
          {formatCurrency(stcgNet)}
        </div>
        <div className={ltcgNet < 0 ? "val-red" : "val-green"}>
          {formatCurrency(ltcgNet)}
        </div>
      </div>

      <div className="card-divider" />

      <div className="card-total">
        <span>Realised Capital Gains</span>
        <span className={total < 0 ? "val-red" : "val-green"}>
          {formatCurrency(total)}
        </span>
      </div>
    </div>
  );
};

export default PreHarvestCard;