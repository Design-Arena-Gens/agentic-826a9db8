import { ProjectData, CalculationResults } from '@/types';

export function calculateOnGrid(data: ProjectData): CalculationResults {
  const { power, consumption } = data.technicalData;
  
  const panelCount = Math.ceil(power / 0.4);
  const inverterSize = power * 1.2;
  const estimatedProduction = power * 4.5 * 365;
  const efficiency = 0.85;
  const cost = panelCount * 300 + inverterSize * 150;
  const roi = (estimatedProduction * 0.15) / cost;
  
  const monthlyProduction = [
    power * 3.5 * 31,
    power * 4.0 * 28,
    power * 4.5 * 31,
    power * 5.0 * 30,
    power * 5.5 * 31,
    power * 6.0 * 30,
    power * 6.0 * 31,
    power * 5.5 * 31,
    power * 5.0 * 30,
    power * 4.5 * 31,
    power * 4.0 * 30,
    power * 3.5 * 31,
  ];
  
  return {
    estimatedProduction,
    efficiency,
    cost,
    roi,
    panelCount,
    inverterSize,
    monthlyProduction,
  };
}

export function calculateOffGrid(data: ProjectData): CalculationResults {
  const { power, consumption, autonomyDays = 2 } = data.technicalData;
  
  const panelCount = Math.ceil(power / 0.4);
  const batteryCapacity = consumption * autonomyDays * 1.3;
  const inverterSize = power * 1.2;
  const estimatedProduction = power * 4.5 * 365;
  const efficiency = 0.80;
  const cost = panelCount * 300 + batteryCapacity * 200 + inverterSize * 150;
  const roi = (estimatedProduction * 0.15) / cost;
  
  const monthlyProduction = [
    power * 3.5 * 31,
    power * 4.0 * 28,
    power * 4.5 * 31,
    power * 5.0 * 30,
    power * 5.5 * 31,
    power * 6.0 * 30,
    power * 6.0 * 31,
    power * 5.5 * 31,
    power * 5.0 * 30,
    power * 4.5 * 31,
    power * 4.0 * 30,
    power * 3.5 * 31,
  ];
  
  return {
    estimatedProduction,
    efficiency,
    cost,
    roi,
    panelCount,
    batteryCapacity,
    inverterSize,
    monthlyProduction,
  };
}

export function calculatePompage(data: ProjectData): CalculationResults {
  const { power, pumpFlow = 10, pumpHead = 50 } = data.technicalData;
  
  const requiredPower = (pumpFlow * pumpHead * 9.81) / (3600 * 0.7);
  const panelCount = Math.ceil(requiredPower / 0.4);
  const inverterSize = requiredPower * 1.3;
  const estimatedProduction = requiredPower * 6 * 365;
  const efficiency = 0.75;
  const cost = panelCount * 300 + inverterSize * 200;
  const roi = (estimatedProduction * 0.10) / cost;
  
  const monthlyProduction = [
    requiredPower * 4.5 * 31,
    requiredPower * 5.0 * 28,
    requiredPower * 5.5 * 31,
    requiredPower * 6.0 * 30,
    requiredPower * 6.5 * 31,
    requiredPower * 7.0 * 30,
    requiredPower * 7.0 * 31,
    requiredPower * 6.5 * 31,
    requiredPower * 6.0 * 30,
    requiredPower * 5.5 * 31,
    requiredPower * 5.0 * 30,
    requiredPower * 4.5 * 31,
  ];
  
  return {
    estimatedProduction,
    efficiency,
    cost,
    roi,
    panelCount,
    inverterSize,
    monthlyProduction,
  };
}
