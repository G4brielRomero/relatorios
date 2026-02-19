export const formatNumber = (num: number, decimals = 2) =>
  num.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

export const formatWeight = (num: number) =>
  num.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
