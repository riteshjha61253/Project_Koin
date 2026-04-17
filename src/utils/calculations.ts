import type { Holding, CapitalGains } from "../types";

// ✅ SAFE + IMMUTABLE
export const calculateAfterHarvest = (
  selectedKeys: string[],
  holdings: Holding[],
  base: CapitalGains
): CapitalGains => {
  const updated: CapitalGains = {
    stcg: { ...base.stcg },
    ltcg: { ...base.ltcg },
  };

  selectedKeys.forEach((key) => {
    const asset = holdings.find((h) => `${h.coin}__${h.coinName}` === key);
    if (!asset) return;

    // STCG
    if (asset.stcg.gain >= 0) {
      updated.stcg.profits += asset.stcg.gain;
    } else {
      updated.stcg.losses += Math.abs(asset.stcg.gain);
    }

    // LTCG
    if (asset.ltcg.gain >= 0) {
      updated.ltcg.profits += asset.ltcg.gain;
    } else {
      updated.ltcg.losses += Math.abs(asset.ltcg.gain);
    }
  });

  return updated;
};

export const getHoldingKey = (h: { coin: string; coinName: string }) =>
  `${h.coin}__${h.coinName}`;

// ✅ NO SCIENTIFIC NOTATION EVER
export const formatCurrency = (n: number): string => {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";

  if (abs === 0) return "$0";

  // 🔥 handle tiny values safely
  if (abs < 1) {
    return sign + "$" + abs.toFixed(6).replace(/\.?0+$/, "");
  }

  if (abs >= 1_000_000_000) {
    return sign + "$" + (abs / 1_000_000_000).toFixed(2) + "B";
  }

  if (abs >= 1_000_000) {
    return sign + "$" + (abs / 1_000_000).toFixed(2) + "M";
  }

  if (abs >= 1_000) {
    return sign + "$" + (abs / 1_000).toFixed(2) + "K";
  }

  return sign + "$" + abs.toFixed(2);
};

// exact tooltip
export const formatExactPrice = (n: number): string => {
  return "$" + n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  });
};

export const formatHolding = (n: number): string => {
  const abs = Math.abs(n);

  if (abs === 0) return "0";

  if (abs < 1) {
    return n.toFixed(6).replace(/\.?0+$/, "");
  }

  if (abs >= 1_000_000) return (n / 1_000_000).toFixed(2) + "M";
  if (abs >= 1_000) return (n / 1_000).toFixed(2) + "K";

  return n.toFixed(4);
};

export const formatPrice = (n: number): string => {
  const abs = Math.abs(n);

  if (abs === 0) return "$0";

  if (abs < 1) {
    return "$" + abs.toFixed(6).replace(/\.?0+$/, "");
  }

  if (abs >= 1_000_000) return "$" + (abs / 1_000_000).toFixed(2) + "M";
  if (abs >= 1_000) return "$" + (abs / 1_000).toFixed(2) + "K";

  return "$" + abs.toFixed(2);
};