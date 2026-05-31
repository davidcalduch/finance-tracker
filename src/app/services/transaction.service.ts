import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Transaction, Category } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = 'http://localhost:8080/api';
  private transactionsEndpoint = `${this.apiUrl}/transactions`;
  private categoriesEndpoint = `${this.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  /**
   * Get all transactions with optional filters
   * @param filters - Optional filters (type, category, startDate, endDate)
   * @returns Observable of Transaction array
   */
  getTransactions(filters?: {
    type?: 'income' | 'expense';
    category?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    size?: number;
  }): Observable<Transaction[]> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.type) params = params.append('type', filters.type);
      if (filters.category) params = params.append('category', filters.category);
      if (filters.startDate) params = params.append('startDate', filters.startDate);
      if (filters.endDate) params = params.append('endDate', filters.endDate);
      if (filters.page) params = params.append('page', filters.page.toString());
      if (filters.size) params = params.append('size', filters.size.toString());
    }

    return this.http.get<Transaction[]>(this.transactionsEndpoint, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get a single transaction by ID
   * @param id - Transaction ID
   * @returns Observable of Transaction
   */
  getTransactionById(id: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.transactionsEndpoint}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Add a new transaction
   * @param transaction - Transaction object to create
   * @returns Observable of created Transaction
   */
  addTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.transactionsEndpoint, transaction).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Update an existing transaction
   * @param id - Transaction ID
   * @param transaction - Updated transaction object
   * @returns Observable of updated Transaction
   */
  updateTransaction(id: string, transaction: Transaction): Observable<Transaction> {
    return this.http.put<Transaction>(`${this.transactionsEndpoint}/${id}`, transaction).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Delete a transaction
   * @param id - Transaction ID
   * @returns Observable of void
   */
  deleteTransaction(id: string): Observable<void> {
    return this.http.delete<void>(`${this.transactionsEndpoint}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get all categories
   * @param type - Optional filter by type (income/expense)
   * @returns Observable of Category array
   */
  getCategories(type?: 'income' | 'expense'): Observable<Category[]> {
    let params = new HttpParams();
    if (type) params = params.append('type', type);

    return this.http.get<Category[]>(this.categoriesEndpoint, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Get transactions summary statistics
   * @param filters - Optional filters
   * @returns Observable with summary statistics
   */
  getTransactionsSummary(filters?: {
    startDate?: string;
    endDate?: string;
  }): Observable<{
    totalIncome: number;
    totalExpenses: number;
    totalTransactions: number;
    averageTransaction: number;
  }> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.startDate) params = params.append('startDate', filters.startDate);
      if (filters.endDate) params = params.append('endDate', filters.endDate);
    }

    return this.http.get<any>(`${this.transactionsEndpoint}/summary`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Export transactions to CSV
   * @param filters - Optional filters
   * @returns Observable of blob
   */
  exportTransactions(filters?: {
    startDate?: string;
    endDate?: string;
  }): Observable<Blob> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.startDate) params = params.append('startDate', filters.startDate);
      if (filters.endDate) params = params.append('endDate', filters.endDate);
    }

    return this.http.get(`${this.transactionsEndpoint}/export`, {
      params,
      responseType: 'blob'
    }).pipe(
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
