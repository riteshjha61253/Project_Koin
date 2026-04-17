import React, { useMemo, useState } from "react";
import { useHarvestStore } from "../../../store/useHarvestStore";
import {
  getHoldingKey,
  formatCurrency,
  formatHolding,
  formatPrice,
  formatExactPrice,
} from "../../utils/calculations";

type SortDir = "asc" | "desc";

const PAGE_SIZE = 8;

const SortIcon: React.FC<{ dir: SortDir | null }> = ({ dir }) => (
  <span className={`sort-icon ${dir ? "active" : ""}`}>
    <svg width="8" height="5" viewBox="0 0 8 5">
      <path
        d="M4 0L8 5H0L4 0Z"
        fill={dir === "asc" ? "#3B82F6" : "currentColor"}
        opacity={dir === "asc" ? 1 : 0.35}
      />
    </svg>
    <svg width="8" height="5" viewBox="0 0 8 5">
      <path
        d="M4 5L0 0H8L4 5Z"
        fill={dir === "desc" ? "#3B82F6" : "currentColor"}
        opacity={dir === "desc" ? 1 : 0.35}
      />
    </svg>
  </span>
);

interface PriceWithTooltipProps {
  display: string;
  exact: string;
}

const PriceWithTooltip: React.FC<PriceWithTooltipProps> = ({ display, exact }) => (
  <span className="with-tooltip">
    {display}
    <span className="tooltip-box">{exact}</span>
  </span>
);

const HoldingsTable: React.FC = () => {
  const {
    holdings,
    selected,
    toggleSelect,
    selectAll,
    deselectAll,
    loadingHoldings,
    showAll,
    setShowAll,
  } = useHarvestStore();

  const [stcgSortDir, setStcgSortDir] = useState<SortDir>("desc");

  const sorted = useMemo(() => {
    return [...holdings].sort((a, b) =>
      stcgSortDir === "desc"
        ? b.stcg.gain - a.stcg.gain
        : a.stcg.gain - b.stcg.gain
    );
  }, [holdings, stcgSortDir]);

  const visible = showAll ? sorted : sorted.slice(0, PAGE_SIZE);

  const allSelected =
    holdings.length > 0 &&
    holdings.every((h:any) => selected[getHoldingKey(h)]);
  const someSelected = holdings.some((h) => selected[getHoldingKey(h)]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) selectAll();
    else deselectAll();
  };

  const toggleStcgSort = () =>
    setStcgSortDir((d) => (d === "desc" ? "asc" : "desc"));

  if (loadingHoldings) {
    return (
      <div className="table-wrap">
        <div className="table-header-row">
          <h3 className="table-title">Holdings</h3>
        </div>
        <div className="table-loading">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="table-skeleton-row">
              <div className="skeleton sk-check" />
              <div className="skeleton sk-asset" />
              <div className="skeleton sk-cell-sm" />
              <div className="skeleton sk-cell-sm" />
              <div className="skeleton sk-cell-sm" />
              <div className="skeleton sk-cell-sm" />
              <div className="skeleton sk-cell-sm" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <div className="table-header-row">
        <h3 className="table-title">Holdings</h3>
        <button
          className="view-all-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show less" : `View all (${holdings.length})`}
        </button>
      </div>

      <div className="table-scroll">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="th-check">
                <input
                  type="checkbox"
                  className="row-checkbox"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected && !allSelected;
                  }}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="th-asset">Asset</th>
              <th>Holdings / Avg Buy Price</th>
              <th>Current Price</th>
              <th className="th-sortable" onClick={toggleStcgSort}>
                <div className="th-sort-inner">
                  Short-Term Gain
                  <SortIcon dir={stcgSortDir} />
                </div>
              </th>
              <th>Long-Term Gain</th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => {
              const key = getHoldingKey(item);
              const isSel = !!selected[key];

              return (
                <tr
                  key={key}
                  className={`holding-row ${isSel ? "row-selected" : ""}`}
                  onClick={() => toggleSelect(key)}
                >
                  <td className="td-check" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="row-checkbox"
                      checked={isSel}
                      onChange={() => toggleSelect(key)}
                    />
                  </td>

                  <td className="td-asset">
                    <div className="asset-cell">
                      <img
                        src={item.logo}
                        alt={item.coin}
                        className="coin-logo"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Ccircle cx='14' cy='14' r='14' fill='%23253352'/%3E%3C/svg%3E";
                        }}
                      />
                      <div>
                        <p className="coin-ticker">{item.coin}</p>
                        <p className="coin-name" title={item.coinName}>
                          {item.coinName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <p className="td-primary">
                      <PriceWithTooltip
                        display={formatHolding(item.totalHolding)}
                        exact={item.totalHolding.toPrecision(8)}
                      />
                    </p>
                    <p className="td-secondary">
                      <PriceWithTooltip
                        display={formatPrice(item.averageBuyPrice)}
                        exact={formatExactPrice(item.averageBuyPrice)}
                      />
                    </p>
                  </td>

                  <td>
                    <p className="td-primary">
                      <PriceWithTooltip
                        display={formatPrice(item.currentPrice)}
                        exact={formatExactPrice(item.currentPrice)}
                      />
                    </p>
                  </td>

                  <td>
                    <p className={`td-primary gain-val ${item.stcg.gain < 0 ? "val-red" : "val-green"}`}>
                      <PriceWithTooltip
                        display={formatCurrency(item.stcg.gain)}
                        exact={formatExactPrice(item.stcg.gain)}
                      />
                    </p>
                    <p className="td-secondary">{formatHolding(item.stcg.balance)}</p>
                  </td>

                  <td>
                    <p className={`td-primary gain-val ${item.ltcg.gain < 0 ? "val-red" : "val-green"}`}>
                      <PriceWithTooltip
                        display={formatCurrency(item.ltcg.gain)}
                        exact={formatExactPrice(item.ltcg.gain)}
                      />
                    </p>
                    <p className="td-secondary">{formatHolding(item.ltcg.balance)}</p>
                  </td>

                  <td>
                    <p className={`td-primary ${isSel ? "sell-amount" : "sell-dash"}`}>
                      {isSel ? formatHolding(item.totalHolding) : "—"}
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!showAll && holdings.length > PAGE_SIZE && (
        <div className="table-footer">
          <button className="view-all-btn" onClick={() => setShowAll(true)}>
            View all {holdings.length} holdings
          </button>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;