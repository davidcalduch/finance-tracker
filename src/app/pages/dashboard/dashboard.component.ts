import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration } from 'chart.js';
import { StatCardComponent } from '../../components/stat-card/stat-card.component';
import { ChartCardComponent } from '../../components/chart-card/chart-card.component';
import { DashboardStats } from '../../models/dashboard-stats.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatCardComponent, ChartCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  dashboardStats: DashboardStats = {
    totalExpenses: 0,
    totalIncome: 0,
    totalSavings: 0,
    monthlyBalance: 0
  };

  categoryPieChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: []
  };

  monthlyLineChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: []
  };

  categoryPieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#ffffff',
          font: {
            size: 12
          }
        }
      }
    }
  };

  monthlyLineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#ffffff',
          font: {
            size: 12
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#ffffff'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      y: {
        ticks: {
          color: '#ffffff'
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    }
  };

  ngOnInit(): void {
    this.loadMockData();
  }

  private loadMockData(): void {
    // Mock dashboard stats
    this.dashboardStats = {
      totalExpenses: 3450.50,
      totalIncome: 5800.00,
      totalSavings: 2349.50,
      monthlyBalance: 2349.50
    };

    // Mock category pie chart data
    this.categoryPieChartData = {
      labels: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills', 'Other'],
      datasets: [
        {
          data: [800, 450, 600, 350, 900, 350.50],
          backgroundColor: [
            '#6366f1',
            '#8b5cf6',
            '#ec4899',
            '#f59e0b',
            '#10b981',
            '#6b7280'
          ],
          borderWidth: 0
        }
      ]
    };

    // Mock monthly line chart data
    this.monthlyLineChartData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        {
          label: 'Income',
          data: [5200, 5400, 5100, 5800, 5600, 5800],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Expenses',
          data: [3200, 3500, 3100, 3800, 3400, 3450],
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  }
}
