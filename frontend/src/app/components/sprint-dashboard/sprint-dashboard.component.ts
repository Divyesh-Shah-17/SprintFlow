import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BurndownChartComponent } from '../burndown-chart/burndown-chart.component';
import { ActivityStreamComponent } from '../activity-stream/activity-stream.component';
import { BoardStore } from '../../core/store/board.store';

@Component({
  selector: 'app-sprint-dashboard',
  standalone: true,
  imports: [CommonModule, BurndownChartComponent, ActivityStreamComponent],
  template: `
    <div class="p-6">
      <div class="mb-8">
        <h1 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">Sprint Analytics</h1>
        <p class="text-slate-400 text-sm mt-1">Real-time sprint metrics, burn rate, and activity logging</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="glass-panel rounded-2xl p-5 border border-slate-800/80 bg-slate-900/40 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-3 text-indigo-500/20 group-hover:text-indigo-500/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <span class="text-slate-500 text-xs font-bold uppercase tracking-wider">Days Remaining</span>
          <h3 class="text-3xl font-black text-slate-100 mt-2">4 <span class="text-xs text-slate-400 font-normal">/ 10 days</span></h3>
          <p class="text-xs text-slate-400 mt-2">Active Sprint 12 (Ends Friday)</p>
        </div>

        <div class="glass-panel rounded-2xl p-5 border border-slate-800/80 bg-slate-900/40 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-3 text-purple-500/20 group-hover:text-purple-500/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286Zm0 13.036h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <span class="text-slate-500 text-xs font-bold uppercase tracking-wider">Sprint Velocity</span>
          <h3 class="text-3xl font-black text-slate-100 mt-2">{{ completedPoints() }} <span class="text-xs text-slate-400 font-normal">/ {{ totalPoints() }} SP</span></h3>
          <div class="w-full bg-slate-800 rounded-full h-1.5 mt-3 overflow-hidden">
            <div class="bg-gradient-to-r from-indigo-500 to-pink-500 h-1.5 rounded-full" [style.width.%]="progressPercent()"></div>
          </div>
        </div>

        <div class="glass-panel rounded-2xl p-5 border border-slate-800/80 bg-slate-900/40 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-3 text-pink-500/20 group-hover:text-pink-500/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 2.24V19.5m9.967-12.76A4.853 4.853 0 0 1 18 10.5h-1.5V9H18Z" />
            </svg>
          </div>
          <span class="text-slate-500 text-xs font-bold uppercase tracking-wider">Remaining Scope</span>
          <h3 class="text-3xl font-black text-slate-100 mt-2">{{ remainingPoints() }} <span class="text-xs text-slate-400 font-normal">SP left</span></h3>
          <p class="text-xs text-slate-400 mt-2">Burn rate: {{ burnRate() | number:'1.0-1' }} SP / day</p>
        </div>

        <div class="glass-panel rounded-2xl p-5 border border-slate-800/80 bg-slate-900/40 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-3 text-emerald-500/20 group-hover:text-emerald-500/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <span class="text-slate-500 text-xs font-bold uppercase tracking-wider">Work Item Ratio</span>
          <h3 class="text-3xl font-black text-slate-100 mt-2">{{ completedIssuesCount() }} <span class="text-xs text-slate-400 font-normal">/ {{ totalIssuesCount() }} items</span></h3>
          <p class="text-xs text-slate-400 mt-2">{{ activeIssuesCount() }} items in progress or review</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <app-burndown-chart></app-burndown-chart>
        </div>
        <div>
          <app-activity-stream></app-activity-stream>
        </div>
      </div>
    </div>
  `
})
export class SprintDashboardComponent {
  private store = inject(BoardStore);

  public totalPoints = computed(() => {
    return this.store.issues()
      .filter(i => i.type !== 'Epic')
      .reduce((sum, i) => sum + (i.storyPoints || 0), 0);
  });

  public completedPoints = computed(() => {
    return this.store.issues()
      .filter(i => i.type !== 'Epic' && i.status === 'Done')
      .reduce((sum, i) => sum + (i.storyPoints || 0), 0);
  });

  public remainingPoints = computed(() => {
    return this.totalPoints() - this.completedPoints();
  });

  public progressPercent = computed(() => {
    const total = this.totalPoints();
    if (total === 0) return 0;
    return (this.completedPoints() / total) * 100;
  });

  public burnRate = computed(() => {
    const elapsedDays = 6;
    return this.completedPoints() / elapsedDays;
  });

  public totalIssuesCount = computed(() => {
    return this.store.issues().filter(i => i.type !== 'Epic').length;
  });

  public completedIssuesCount = computed(() => {
    return this.store.issues().filter(i => i.type !== 'Epic' && i.status === 'Done').length;
  });

  public activeIssuesCount = computed(() => {
    return this.store.issues().filter(i => i.type !== 'Epic' && (i.status === 'InProgress' || i.status === 'Review')).length;
  });
}
