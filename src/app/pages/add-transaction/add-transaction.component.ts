import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TransactionFormComponent } from '../../components/transaction-form/transaction-form.component';
import { Transaction } from '../../models/transaction.model';
import { MockDataService } from '../../services/mock-data.service';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, TransactionFormComponent],
  templateUrl: './add-transaction.component.html',
  styleUrl: './add-transaction.component.scss'
})
export class AddTransactionComponent {
  constructor(
    private router: Router,
    private mockDataService: MockDataService
  ) {}

  onFormSubmit(transaction: Transaction): void {
    console.log('Transaction submitted:', transaction);
    // TODO: Add transaction to data service
    // For now, just navigate back to transactions
    this.router.navigate(['/transactions']);
  }

  onFormCancel(): void {
    this.router.navigate(['/transactions']);
  }
}
