function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('販売数シミュレーション')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function calculateSalesSimulation(input) {
  const prices = input.prices.map(Number).filter(function(v) { return v > 0; });
  const targets = input.targets.map(Number).filter(function(v) { return v > 0; });
  const feeRate = Math.min(Math.max(Number(input.feeRate || 0), 0), 99.9) / 100;

  return prices.map(function(price) {
    const netPrice = price * (1 - feeRate);
    return {
      price: price,
      netPrice: Math.round(netPrice),
      counts: targets.map(function(target) {
        return Math.ceil(target / netPrice);
      })
    };
  });
}
