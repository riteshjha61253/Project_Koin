import React from "react";
import { useHarvestStore } from "../../../store/useHarvestStore";
import {
  calculateAfterHarvest,
  formatCurrency,
} from "../../utils/calculations";
import { CardSkeleton } from "../common/Skeleton";

const PostHarvestCard: React.FC = () => {
  const { capitalGains, holdings, selected, loadingGains } = useHarvestStore();

  if (loadingGains || !capitalGains) return <CardSkeleton />;

  const selectedKeys = Object.keys(selected).filter((k) => selected[k]);
  const updated = calculateAfterHarvest(selectedKeys, holdings, capitalGains);

  const stcgNet = updated.stcg.profits - updated.stcg.losses;
  const ltcgNet = updated.ltcg.profits - updated.ltcg.losses;
  const total = stcgNet + ltcgNet;

  const preTotal =
    capitalGains.stcg.profits -
    capitalGains.stcg.losses +
    (capitalGains.ltcg.profits - capitalGains.ltcg.losses);

  const savings = preTotal - total;

  const impact = {
    stcgProfit: updated.stcg.profits - capitalGains.stcg.profits,
    stcgLoss: updated.stcg.losses - capitalGains.stcg.losses,
    ltcgProfit: updated.ltcg.profits - capitalGains.ltcg.profits,
    ltcgLoss: updated.ltcg.losses - capitalGains.ltcg.losses,
  };

  const netImpact =
    impact.stcgProfit -
    impact.stcgLoss +
    impact.ltcgProfit -
    impact.ltcgLoss;

  const totalProfit = impact.stcgProfit + impact.ltcgProfit;
  const totalLoss = impact.stcgLoss + impact.ltcgLoss;

  return (
    <div className="harvest-card card-blue clean-card">
      <h2 className="card-title">After Harvesting</h2>

      {/* SUMMARY */}
      <div className="summary-box clean-box">
        <div>
          <p className="summary-label">Effective Gain</p>
          <p className={`summary-value ${total < 0 ? "val-red" : "val-green"}`}>
            {formatCurrency(total)}
          </p>
        </div>

        <div>
          <p className="summary-label">Tax Impact</p>
          <p className={savings > 0 ? "val-green" : "val-red"}>
            {savings > 0 ? "↓ " : "↑ "}
            {formatCurrency(Math.abs(savings))}
          </p>
        </div>
      </div>

      {/* MINI */}
      <div className="mini-cards">
        <div className="mini-card clean-box">
          <p>STCG</p>
          <h3 className={stcgNet < 0 ? "val-red" : "val-green"}>
            {formatCurrency(stcgNet)}
          </h3>
        </div>

        <div className="mini-card clean-box">
          <p>LTCG</p>
          <h3 className={ltcgNet < 0 ? "val-red" : "val-green"}>
            {formatCurrency(ltcgNet)}
          </h3>
        </div>
      </div>

      <div className="card-divider" />

      {/* IMPACT */}
      <div className="impact-box clean-box">
        <h4 className="impact-title">Harvest Breakdown</h4>

        <div className="impact-row">
          <span>Profit Added</span>
          <span className="val-green">+{formatCurrency(totalProfit)}</span>
        </div>

        <div className="impact-row">
          <span>Loss Harvested</span>
          <span className="val-red">-{formatCurrency(totalLoss)}</span>
        </div>

        <div className="impact-bar">
          <div
            className="bar-loss"
            style={{ width: `${Math.min(100, totalLoss / 200)}%` }}
          />
          <div
            className="bar-profit"
            style={{ width: `${Math.min(100, totalProfit / 200)}%` }}
          />
        </div>

        <div className="impact-row total">
          <span>Net Impact</span>
          <span className={netImpact < 0 ? "val-red" : "val-green"}>
            {formatCurrency(netImpact)}
          </span>
        </div>
      </div>

      {savings !== 0 && (
        <div className="savings-banner clean-banner">
          🎯 {savings > 0 ? "Tax saved" : "Tax increased"}{" "}
          <strong>{formatCurrency(Math.abs(savings))}</strong>
        </div>
      )}
    </div>
  );
};

export default PostHarvestCard;