import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { DashboardStats, CategoryBreakdown, MonthlyTrend } from '../models/dashboard-stats.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8080/api';
  private dashboardEndpoint = `${this.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  /**
   * Get dashboard statistics
   * @param period - Optional period (e.g., 'month', 'year', 'all')
   * @returns Observable of DashboardStats
   */
  getDashboardStats(period?: string): Observable<DashboardStats> {
    let params = new HttpParams();
    if (period) params = params.append('period', period);

    return this.http.get<DashboardStats>(this.dashboardEndpoint, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get category breakdown for expenses/income
   * @param type - Optional filter by type (income/expense)
   * @param period - Optional period filter
   * @returns Observable of CategoryBreakdown array
   */
  getCategoryBreakdown(
    type?: 'income' | 'expense',
    period?: string
  ): Observable<CategoryBreakdown[]> {
    let params = new HttpParams();
    if (type) params = params.append('type', type);
    if (period) params = params.append('period', period);

    return this.http.get<CategoryBreakdown[]>(`${this.dashboardEndpoint}/categories`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get monthly trend data
   * @param months - Number of months to retrieve (default: 6)
   * @returns Observable of MonthlyTrend array
   */
  getMonthlyTrend(months: number = 6): Observable<MonthlyTrend[]> {
    const params = new HttpParams().append('months', months.toString());

    return this.http.get<MonthlyTrend[]>(`${this.dashboardEndpoint}/trends`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get recent transactions for dashboard
   * @param limit - Number of recent transactions to retrieve (default: 5)
   * @returns Observable of Transaction array
   */
  getRecentTransactions(limit: number = 5): Observable<any[]> {
    const params = new HttpParams().append('limit', limit.toString());

    return this.http.get<any[]>(`${this.dashboardEndpoint}/recent`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get financial health score
   * @returns Observable with health score data
   */
  getFinancialHealth(): Observable<{
    score: number;
    savingsRate: number;
    debtToIncomeRatio: number;
    emergencyFundMonths: number;
    recommendations: string[];
  }> {
    return this.http.get<any>(`${this.dashboardEndpoint}/health`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get budget vs actual spending
   * @param period - Optional period filter
   * @returns Observable with budget comparison data
   */
  getBudgetComparison(period?: string): Observable<{
    category: string;
    budget: number;
    actual: number;
    remaining: number;
    percentage: number;
  }[]> {
    let params = new HttpParams();
    if (period) params = params.append('period', period);

    return this.http.get<any[]>(`${this.dashboardEndpoint}/budget`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get income vs expenses over time
   * @param period - Period to analyze (e.g., '6months', '1year')
   * @returns Observable with income vs expenses data
   */
  getIncomeVsExpenses(period: string = '6months'): Observable<{
    period: string;
    income: number;
    expenses: number;
    net: number;
  }[]> {
    const params = new HttpParams().append('period', period);

    return this.http.get<any[]>(`${this.dashboardEndpoint}/income-expenses`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get top spending categories
   * @param limit - Number of top categories to retrieve (default: 5)
   * @param period - Optional period filter
   * @returns Observable with top spending categories
   */
  getTopSpendingCategories(
    limit: number = 5,
    period?: string
  ): Observable<{
    category: string;
    amount: number;
    percentage: number;
    trend: 'up' | 'down' | 'stable';
  }[]> {
    let params = new HttpParams().append('limit', limit.toString());
    if (period) params = params.append('period', period);

    return this.http.get<any[]>(`${this.dashboardEndpoint}/top-categories`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors
   * @param error - Http error response
   * @returns Observable with error
   */
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    return throwError(() => errorMessage);
  }
}
