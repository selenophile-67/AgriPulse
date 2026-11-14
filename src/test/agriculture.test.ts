import { describe, it, expect } from 'vitest';
import { irrigationNeeded, soilClassification, profit, predictYield } from '@/lib/agriculture';
describe('Agricultural rules',()=>{
it('recommends irrigation below the configured 30 percent minimum',()=>{expect(irrigationNeeded(29,30)).toBe(true);expect(irrigationNeeded(30,30)).toBe(false);});
it('classifies acidic neutral and alkaline soil',()=>{expect(soilClassification(6)).toBe('Acidic');expect(soilClassification(7)).toBe('Neutral');expect(soilClassification(8)).toBe('Alkaline');});
it('calculates cost revenue profit per acre and ROI',()=>{expect(profit(25000,2200,25,5)).toEqual({revenue:55000,profit:30000,perAcre:5000,roi:120});});
it('changes the illustrative prediction with area and soil conditions',()=>{expect(predictYield('Rice',5,6.5,80,800)).toEqual({perAcre:2.2,total:11});expect(predictYield('Rice',5,9,20,200).total).toBeLessThan(11);});
});
