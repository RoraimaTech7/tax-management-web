export interface AccountStatement {
    taxpayerName: string;
    taxId: string;
    totalBalance: number;
    pendingSettlements: any[];
  }