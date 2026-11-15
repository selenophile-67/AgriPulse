export function irrigationNeeded(moisture: number, minimum = 30) { return moisture < minimum; }
export function irrigationPumpState(moisture: number, minimum: number, maximum: number, running: boolean) {
  if (moisture < minimum) return true;
  if (moisture >= maximum) return false;
  return running;
}
export function greenhouseFanState(temperature: number, threshold: number) { return temperature > threshold; }
export function soilClassification(ph: number) { return ph < 6.5 ? 'Acidic' : ph > 7.5 ? 'Alkaline' : 'Neutral'; }
export function predictYield(crop: string, area: number, ph: number, nitrogen: number, rainfall: number) {
  const baseline = ({Rice: 2.2, Wheat: 1.8, Maize: 2.6, Tomato: 9.5} as Record<string, number>)[crop] ?? 2;
  const suitability = Math.max(.35, Math.min(1.15, 1 - Math.abs(ph - 6.5) * .08 + (nitrogen - 80) * .001 + (rainfall - 800) * .00004));
  return { perAcre: +(baseline * suitability).toFixed(2), total: +(baseline * suitability * area).toFixed(2) };
}
export function profit(cost: number, production: number, price: number, area: number) { const revenue = production * price; return { revenue, profit: revenue - cost, perAcre: cost / area, roi: cost > 0 ? (revenue - cost) / cost * 100 : 0 }; }
export function recommendCrops(ph: number, rainfall: number, nitrogen: number) {
  return [{name:'Rice',rain:1200,ph:6.2,water:'High',season:'Kharif',days:120},{name:'Maize',rain:700,ph:6.5,water:'Moderate',season:'Kharif',days:100},{name:'Wheat',rain:500,ph:6.8,water:'Moderate',season:'Rabi',days:130},{name:'Millet',rain:400,ph:6.5,water:'Low',season:'Kharif',days:90},{name:'Tomato',rain:700,ph:6.3,water:'Moderate',season:'Rabi',days:85}].map(c=>({...c,score:Math.round(Math.max(20,98-Math.abs(c.ph-ph)*10-Math.abs(c.rain-rainfall)*.025-Math.abs(nitrogen-80)*.1))})).sort((a,b)=>b.score-a.score);
}
export function pageHead(title: string, description: string) { return {meta:[{title:`${title} | AgriPulse`},{name:'description',content:description},{property:'og:title',content:`${title} | AgriPulse`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
