import { Injectable } from '@angular/core';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  getMockTransactions(): Transaction[] {
    return [
      {
        id: '1',
        type: 'expense',
        amount: 85.50,
        category: 'Food & Dining',
        description: 'Grocery shopping at Whole Foods',
        date: new Date('2024-05-30')
      },
      {
        id: '2',
        type: 'income',
        amount: 5200.00,
        category: 'Salary',
        description: 'Monthly salary payment',
        date: new Date('2024-05-29')
      },
      {
        id: '3',
        type: 'expense',
        amount: 45.00,
        category: 'Transportation',
        description: 'Uber ride to downtown',
        date: new Date('2024-05-28')
      },
      {
        id: '4',
        type: 'expense',
        amount: 129.99,
        category: 'Shopping',
        description: 'New headphones from Amazon',
        date: new Date('2024-05-27')
      },
      {
        id: '5',
        type: 'expense',
        amount: 65.00,
        category: 'Entertainment',
        description: 'Movie tickets and snacks',
        date: new Date('2024-05-26')
      },
      {
        id: '6',
        type: 'expense',
        amount: 150.00,
        category: 'Bills',
        description: 'Electric bill payment',
        date: new Date('2024-05-25')
      },
      {
        id: '7',
        type: 'income',
        amount: 350.00,
        category: 'Freelance',
        description: 'Web design project payment',
        date: new Date('2024-05-24')
      },
      {
        id: '8',
        type: 'expense',
        amount: 32.50,
        category: 'Food & Dining',
        description: 'Lunch at restaurant',
        date: new Date('2024-05-23')
      },
      {
        id: '9',
        type: 'expense',
        amount: 89.00,
        category: 'Transportation',
        description: 'Monthly subway pass',
        date: new Date('2024-05-22')
      },
      {
        id: '10',
        type: 'expense',
        amount: 250.00,
        category: 'Shopping',
        description: 'New running shoes',
        date: new Date('2024-05-21')
      },
      {
        id: '11',
        type: 'expense',
        amount: 45.00,
        category: 'Entertainment',
        description: 'Netflix subscription',
        date: new Date('2024-05-20')
      },
      {
        id: '12',
        type: 'expense',
        amount: 120.00,
        category: 'Bills',
        description: 'Internet bill',
        date: new Date('2024-05-19')
      },
      {
        id: '13',
        type: 'income',
        amount: 200.00,
        category: 'Investment',
        description: 'Stock dividend payment',
        date: new Date('2024-05-18')
      },
      {
        id: '14',
        type: 'expense',
        amount: 55.00,
        category: 'Food & Dining',
        description: 'Dinner with friends',
        date: new Date('2024-05-17')
      },
      {
        id: '15',
        type: 'expense',
        amount: 35.00,
        category: 'Transportation',
        description: 'Gas for car',
        date: new Date('2024-05-16')
      },
      {
        id: '16',
        type: 'expense',
        amount: 180.00,
        category: 'Shopping',
        description: 'Clothing purchase',
        date: new Date('2024-05-15')
      },
      {
        id: '17',
        type: 'expense',
        amount: 75.00,
        category: 'Entertainment',
        description: 'Concert tickets',
        date: new Date('2024-05-14')
      },
      {
        id: '18',
        type: 'expense',
        amount: 95.00,
        category: 'Bills',
        description: 'Phone bill',
        date: new Date('2024-05-13')
      },
      {
        id: '19',
        type: 'income',
        amount: 150.00,
        category: 'Freelance',
        description: 'Logo design project',
        date: new Date('2024-05-12')
      },
      {
        id: '20',
        type: 'expense',
        amount: 42.00,
        category: 'Food & Dining',
        description: 'Coffee and pastries',
        date: new Date('2024-05-11')
      },
      {
        id: '21',
        type: 'expense',
        amount: 28.00,
        category: 'Transportation',
        description: 'Parking fee',
        date: new Date('2024-05-10')
      },
      {
        id: '22',
        type: 'expense',
        amount: 199.00,
        category: 'Shopping',
        description: 'Smart watch',
        date: new Date('2024-05-09')
      },
      {
        id: '23',
        type: 'expense',
        amount: 15.00,
        category: 'Entertainment',
        description: 'Spotify subscription',
        date: new Date('2024-05-08')
      },
      {
        id: '24',
        type: 'expense',
        amount: 80.00,
        category: 'Bills',
        description: 'Water bill',
        date: new Date('2024-05-07')
      },
      {
        id: '25',
        type: 'income',
        amount: 500.00,
        category: 'Investment',
        description: 'Bond interest payment',
        date: new Date('2024-05-06')
      }
    ];
  }
}
