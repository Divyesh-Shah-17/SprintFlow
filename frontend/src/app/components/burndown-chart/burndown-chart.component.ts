import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Point {
  day: string;
  ideal: number;
  actual: number;
}

@Component({
  selector: 'app-burndown-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel border border-slate-805 rounded-3xl p-6 bg-slate-900/20 relative overflow-hidden">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-extrabold text-slate-100">Sprint Velocity</h2>
          <p class="text-slate-400 text-xs mt-0.5">Ideal vs Actual story points burn down</p>
        </div>
        <div class="flex items-center gap-4 text-xs font-semibold">
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-0.5 bg-indigo-500 rounded border-t-2 border-dashed border-indigo-500"></span>
            <span class="text-slate-400">Ideal Trend</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="w-3 h-1 bg-pink-500 rounded"></span>
            <span class="text-slate-200">Actual Remaining</span>
          </div>
        </div>
      </div>

      <div class="relative w-full overflow-x-auto">
        <svg [attr.viewBox]="'0 0 ' + width + ' ' + height" class="w-full min-w-[500px] h-auto overflow-visible">
          <defs>
            <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ec4899" stop-opacity="0.15" />
              <stop offset="100%" stop-color="#ec4899" stop-opacity="0.0" />
            </linearGradient>
          </defs>

          @for (yVal of yTicks(); track yVal) {
            <line x1="40" [attr.y1]="getY(yVal)" [attr.x2]="width - 40" [attr.y2]="getY(yVal)" stroke="rgba(255,255,255,0.05)" stroke-width="1"></line>
            <text x="15" [attr.y]="getY(yVal) + 4" fill="rgba(255,255,255,0.3)" font-size="10" text-anchor="middle" font-family="sans-serif">{{ yVal }}</text>
          }

          <polyline fill="none" stroke="#6366f1" stroke-width="2" stroke-dasharray="6,4" [attr.points]="idealPath()"></polyline>

          <path [attr.d]="actualAreaPath()" fill="url(#actualGrad)"></path>
          <polyline fill="none" stroke="#ec4899" stroke-width="4" [attr.points]="actualPath()" stroke-linecap="round"></polyline>

          @for (pt of chartData; track pt.day; let i = $index) {
            <line [attr.x1]="getX(i)" y1="40" [attr.x2]="getX(i)" [attr.y2]="height - 40" stroke="rgba(255,255,255,0.03)" stroke-width="1"></line>
            <text [attr.x]="getX(i)" [attr.y]="height - 15" fill="rgba(255,255,255,0.4)" font-size="10" text-anchor="middle" font-family="sans-serif">{{ pt.day }}</text>

            <circle [attr.cx]="getX(i)" [attr.cy]="getY(pt.ideal)" r="4" fill="#6366f1" class="cursor-pointer hover:r-6 transition-all"></circle>

            <circle [attr.cx]="getX(i)" [attr.cy]="getY(pt.actual)" r="5" fill="#ec4899" stroke="#1e1b4b" stroke-width="1.5" class="cursor-pointer hover:r-7 transition-all"></circle>
          }

          <line x1="40" [attr.y1]="height - 40" [attr.x2]="width - 40" [attr.y2]="height - 40" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"></line>
          <line x1="40" y1="40" x2="40" [attr.y2]="height - 40" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"></line>
        </svg>
      </div>
    </div>
  `
})
export class BurndownChartComponent {
  public width = 600;
  public height = 300;
  private padding = 40;
  private maxPoints = 35;

  public chartData: Point[] = [
    { day: 'Day 0', ideal: 35, actual: 35 },
    { day: 'Day 1', ideal: 31.5, actual: 35 },
    { day: 'Day 2', ideal: 28, actual: 32 },
    { day: 'Day 3', ideal: 24.5, actual: 27 },
    { day: 'Day 4', ideal: 21, actual: 27 },
    { day: 'Day 5', ideal: 17.5, actual: 20 },
    { day: 'Day 6', ideal: 14, actual: 18 },
    { day: 'Day 7', ideal: 10.5, actual: 12 },
    { day: 'Day 8', ideal: 7, actual: 9 },
    { day: 'Day 9', ideal: 3.5, actual: 4 },
    { day: 'Day 10', ideal: 0, actual: 0 }
  ];

  public getX(index: number): number {
    const totalDays = this.chartData.length;
    return this.padding + (index / (totalDays - 1)) * (this.width - 2 * this.padding);
  }

  public getY(value: number): number {
    return (this.height - this.padding) - (value / this.maxPoints) * (this.height - 2 * this.padding);
  }

  public yTicks() {
    return [0, 5, 10, 15, 20, 25, 30, 35];
  }

  public idealPath = computed(() => {
    return this.chartData.map((pt, i) => `${this.getX(i)},${this.getY(pt.ideal)}`).join(' ');
  });

  public actualPath = computed(() => {
    return this.chartData.map((pt, i) => `${this.getX(i)},${this.getY(pt.actual)}`).join(' ');
  });

  public actualAreaPath = computed(() => {
    const points = this.chartData.map((pt, i) => `${this.getX(i)},${this.getY(pt.actual)}`);
    const startX = this.getX(0);
    const endX = this.getX(this.chartData.length - 1);
    const baselineY = this.height - this.padding;
    return `M ${startX} ${baselineY} L ${points.join(' L ')} L ${endX} ${baselineY} Z`;
  });
}
