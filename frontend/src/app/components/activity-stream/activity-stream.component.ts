import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardStore } from '../../core/store/board.store';

@Component({
  selector: 'app-activity-stream',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel border border-slate-800 rounded-3xl p-6 bg-slate-900/20 relative overflow-hidden h-full flex flex-col">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-xl font-extrabold text-slate-100 flex items-center gap-2">
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Activity Stream
          </h2>
          <p class="text-slate-400 text-xs mt-0.5">Real-time update stream from SignalR</p>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto max-h-[400px] pr-2 flex flex-col gap-3.5">
        @for (act of store.activities(); track act.id) {
          <div class="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-850 hover:border-slate-800/80 transition-all flex gap-3 items-start group animate-fadeIn">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-xs text-white shadow-[0_0_12px_rgba(99,102,241,0.2)] flex-shrink-0">
              {{ act.user.substring(0, 2).toUpperCase() }}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-baseline justify-between gap-2">
                <span class="font-bold text-slate-200 text-xs">{{ act.user }}</span>
                <span class="text-[9px] text-slate-500 whitespace-nowrap">{{ act.timestamp }}</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">
                <span class="text-indigo-400 font-medium">{{ act.action }}</span>
                on
                <span class="text-slate-300 font-semibold group-hover:text-pink-400 transition-colors">{{ act.issueTitle }}</span>
              </p>
            </div>
          </div>
        } @empty {
          <div class="flex-1 flex flex-col items-center justify-center py-12 text-center text-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8 opacity-40 mb-3 animate-pulse">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.75c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18V6a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 6v12a2.25 2.25 0 0 1-2.25 2.25H5.25" />
            </svg>
            <span class="text-xs">Waiting for activities...</span>
          </div>
        }
      </div>
    </div>
  `
})
export class ActivityStreamComponent {
  public store = inject(BoardStore);
}
