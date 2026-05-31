import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss'
})
export class StatCardComponent {
  @Input() title!: string;
  @Input() value!: number;
  @Input() icon!: string;
  @Input() trend?: number;
  @Input() color: 'primary' | 'success' | 'warning' | 'danger' = 'primary';

  get trendIcon(): string {
    if (!this.trend) return '';
    return this.trend > 0 ? 'trending_up' : 'trending_down';
  }

  get trendClass(): string {
    if (!this.trend) return '';
    return this.trend > 0 ? 'positive' : 'negative';
  }

  formatValue(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  }

  getAbsoluteTrend(): number {
    return Math.abs(this.trend || 0);
  }
}
