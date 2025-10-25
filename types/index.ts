export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  photoUrl?: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  type: 'on-grid' | 'off-grid' | 'pompage';
  location: string;
  createdAt: Date;
  updatedAt: Date;
  data: ProjectData;
  results?: CalculationResults;
}

export interface ProjectData {
  generalInfo: {
    projectName: string;
    location: string;
    clientName?: string;
    date: string;
  };
  technicalData: {
    power: number;
    consumption: number;
    voltage?: number;
    autonomyDays?: number;
    pumpFlow?: number;
    pumpHead?: number;
  };
}

export interface CalculationResults {
  estimatedProduction: number;
  efficiency: number;
  cost: number;
  roi: number;
  panelCount: number;
  batteryCapacity?: number;
  inverterSize: number;
  monthlyProduction: number[];
}
