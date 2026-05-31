import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './transaction-form.component.html',
  styleUrl: './transaction-form.component.scss'
})
export class TransactionFormComponent {
  @Input() transaction?: Transaction;
  @Output() formSubmit = new EventEmitter<Transaction>();
  @Output() formCancel = new EventEmitter<void>();

  transactionForm: FormGroup;
  categories: string[] = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Bills',
    'Salary',
    'Freelance',
    'Investment',
    'Other'
  ];

  constructor(private fb: FormBuilder) {
    this.transactionForm = this.fb.group({
      type: ['expense', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      date: [new Date(), Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.transaction) {
      this.transactionForm.patchValue({
        type: this.transaction.type,
        amount: this.transaction.amount,
        category: this.transaction.category,
        description: this.transaction.description,
        date: new Date(this.transaction.date)
      });
    }
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.value;
      const transaction: Transaction = {
        id: this.transaction?.id || Date.now().toString(),
        type: formValue.type,
        amount: formValue.amount,
        category: formValue.category,
        description: formValue.description,
        date: formValue.date
      };
      this.formSubmit.emit(transaction);
    } else {
      this.markFormGroupTouched(this.transactionForm);
    }
  }

  onCancel(): void {
    this.formCancel.emit();
  }

  getErrorMessage(field: string): string {
    const control = this.transactionForm.get(field);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;

    if (errors['required']) {
      return `${this.getFieldLabel(field)} is required`;
    }

    if (errors['min']) {
      return `${this.getFieldLabel(field)} must be at least ${errors['min'].min}`;
    }

    if (errors['minlength']) {
      return `${this.getFieldLabel(field)} must be at least ${errors['minlength'].requiredLength} characters`;
    }

    if (errors['maxlength']) {
      return `${this.getFieldLabel(field)} must not exceed ${errors['maxlength'].requiredLength} characters`;
    }

    return 'Invalid value';
  }

  private getFieldLabel(field: string): string {
    const labels: { [key: string]: string } = {
      type: 'Type',
      amount: 'Amount',
      category: 'Category',
      description: 'Description',
      date: 'Date'
    };
    return labels[field] || field;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}
