import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { BoardStore } from './core/store/board.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      <aside class="w-64 border-r border-slate-900 bg-slate-950/80 backdrop-blur-xl flex flex-col fixed h-full z-20">
        <div class="p-6 border-b border-slate-900 flex items-center gap-3">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            SF
          </div>
          <div>
            <h2 class="font-extrabold text-sm tracking-wide bg-gradient-to-r from-indigo-200 to-slate-200 bg-clip-text text-transparent">SprintFlow</h2>
            <span class="text-[9px] text-indigo-400/80 font-bold uppercase tracking-widest">Agile Workspace</span>
          </div>
        </div>

        <nav class="flex-1 p-4 space-y-1.5 mt-4">
          <a routerLink="/board" routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/50" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold border border-transparent hover:bg-slate-900/50 hover:text-slate-200 transition-all" [routerLinkActiveOptions]="{exact: true}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.5-3h15m-15-6h15m-15-6h15" />
            </svg>
            Active Board
          </a>

          <a routerLink="/backlog" routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/50" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold border border-transparent hover:bg-slate-900/50 hover:text-slate-200 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-3.75 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            Backlog
          </a>

          <a routerLink="/dashboard" routerLinkActive="bg-indigo-600/10 text-indigo-400 border-indigo-500/50" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold border border-transparent hover:bg-slate-900/50 hover:text-slate-200 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v5.25c0 .621-.504 1.125-1.125 1.125h-2.25A1.125 1.125 0 0 1 3 18.375v-5.25ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125v-9.75ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v14.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>
            Sprint Analytics
          </a>
        </nav>

        <div class="p-4 border-t border-slate-900">
          <div class="flex items-center gap-3 p-2 rounded-xl bg-slate-900/30 border border-slate-800/40">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" alt="Current User" class="w-9 h-9 rounded-full ring-2 ring-indigo-500" />
            <div class="min-w-0 flex-1">
              <h4 class="text-xs font-bold text-slate-200 truncate">Sophia Chen</h4>
              <span class="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Scrum Master</span>
            </div>
          </div>
        </div>
      </aside>

      <div class="flex-1 pl-64 min-h-screen flex flex-col">
        <header class="h-16 border-b border-slate-900 bg-slate-950/60 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Sprint 12</span>
            <span class="text-slate-600 text-xs">|</span>
            <span class="text-xs text-slate-400 font-medium">Sprint Goal: Refine UI and integrate Apollo state store</span>
          </div>

          <div class="flex items-center gap-4">
            @if (store.loading()) {
              <div class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping"></span>
                <span class="text-[10px] text-indigo-400 font-semibold tracking-wider uppercase">Loading...</span>
              </div>
            } @else {
              <div class="flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span class="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">Synced</span>
              </div>
            }
          </div>
        </header>

        <main class="flex-1 bg-slate-950">
          <router-outlet></router-outlet>
        </main>
      </div>

      <div class="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        @for (notif of store.notifications(); track notif.id) {
          <div [class]="getNotificationClass(notif.type)" class="px-4 py-3 rounded-xl border shadow-xl flex items-center justify-between gap-4 animate-slideIn min-w-[280px]">
            <div class="flex items-center gap-2">
              @if (notif.type === 'success') {
                <span class="text-emerald-400">✓</span>
              } @else if (notif.type === 'error') {
                <span class="text-rose-400">✗</span>
              } @else {
                <span class="text-indigo-400">ℹ</span>
              }
              <span class="text-xs font-semibold text-slate-200">{{ notif.message }}</span>
            </div>
            <button (click)="store.clearNotification(notif.id)" class="text-slate-400 hover:text-white text-xs">&times;</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .animate-slideIn {
      animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes slideIn {
      from {
        transform: translateY(1rem);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
  `]
})
export class AppComponent {
  public store = inject(BoardStore);

  public getNotificationClass(type: string): string {
    switch (type) {
      case 'success':
        return 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200 backdrop-blur-md';
      case 'error':
        return 'bg-rose-950/90 border-rose-500/30 text-rose-200 backdrop-blur-md';
      default:
        return 'bg-slate-900/90 border-slate-700 text-slate-200 backdrop-blur-md';
    }
  }
}
