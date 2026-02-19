export interface ReportData {
  header: {
    registryId: string;
    status: number;
    date: string;
    sapTripId: string;
    fiscalDocId: string;
  };
  origin: {
    farm: string;
    field: string;
    block: string;
    forestAge: number;
    localId: string;
  };
  traceability: {
    destination: string;
    route: string;
    tripType: string;
  };
  metrics: {
    density: number;
    calculatedVolume: number;
    industrialDensity: number;
    scannerVolume: number;
    rpv: number;
    tpc: number;
  };
  scale: {
    grossWeight: number;
    tareWeight: number;
    netWeight: number;
  };
  vehicle: {
    plate: string;
    id: string;
    configuration: string;
    product: string;
    craneOperator: string;
  };
  time: {
    arrivalDate: string;
    weighingTime: string;
    stayDuration: string;
  };
}

// 2. O JSON Mockado (Simulando o Banco de Dados)
export const REPORT_MOCK_DATA: ReportData = {
  header: {
    registryId: "12345",
    status: 1,
    date: "20/11/2025",
    sapTripId: "508538939",
    fiscalDocId: "887765",
  },
  origin: {
    farm: "Debrasa",
    field: "148",
    block: "Q-20",
    forestAge: 17,
    localId: "998",
  },
  traceability: {
    destination: "Eldorado",
    route: "BR-101",
    tripType: "Industrial",
  },
  metrics: {
    density: 900,
    calculatedVolume: 42.78,
    industrialDensity: 850,
    scannerVolume: 42.65,
    rpv: 0.9,
    tpc: 38.5,
  },
  scale: {
    grossWeight: 55000,
    tareWeight: 14500,
    netWeight: 40500,
  },
  vehicle: {
    plate: "TJA-456",
    id: "547",
    configuration: "Bitrem",
    product: "Resíduo",
    craneOperator: "Op Silva",
  },
  time: {
    arrivalDate: "20/11/25",
    weighingTime: "14:30",
    stayDuration: "45 min",
  },
};
