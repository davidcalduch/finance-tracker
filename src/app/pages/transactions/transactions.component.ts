import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TransactionTableComponent } from '../../components/transaction-table/transaction-table.component';
import { MockDataService } from '../../services/mock-data.service';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, TransactionTableComponent],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.scss'
})
export class TransactionsComponent implements OnInit {
  transactions: Transaction[] = [];
  selectedTransaction: Transaction | null = null;

  constructor(private mockDataService: MockDataService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    this.transactions = this.mockDataService.getMockTransactions();
  }

  onTransactionClick(transaction: Transaction): void {
    this.selectedTransaction = transaction;
    console.log('Selected transaction:', transaction);
    // TODO: Open transaction details modal or navigate to details page
  }

  onAddTransaction(): void {
    // TODO: Navigate to add transaction page or open modal
    console.log('Add transaction clicked');
  }

  onExport(): void {
    // TODO: Implement export functionality
    console.log('Export transactions clicked');
  }
}
