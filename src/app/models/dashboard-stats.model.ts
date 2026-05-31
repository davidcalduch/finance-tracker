export interface DashboardStats {
  totalExpenses: number;
  totalIncome: number;
  totalSavings: number;
  monthlyBalance: number;
  period?: string;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
  percentage: number;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}
