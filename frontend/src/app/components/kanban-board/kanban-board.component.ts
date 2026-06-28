import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { BoardStore } from '../../core/store/board.store';
import { Issue, IssueStatus } from '../../core/models';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  template: `
    <div class="p-6">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">Active Sprint Board</h1>
          <p class="text-slate-400 text-sm mt-1">Drag and drop cards to update progress in real-time</p>
        </div>
        <div class="flex items-center gap-3 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
          <button (click)="store.fetchIssues()" class="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all">
            Sync Board
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6" cdkDropListGroup>
        <div class="glass-panel rounded-2xl p-4 flex flex-col min-h-[600px]">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span class="font-bold text-slate-300 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-slate-500 shadow-[0_0_8px_rgba(148,163,184,0.5)]"></span>
              To Do
            </span>
            <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-400">{{ todoIssues().length }}</span>
          </div>
          <div id="ToDo" cdkDropList [cdkDropListData]="todoIssues()" (cdkDropListDropped)="onDrop($event)" class="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[650px] p-1">
            @for (issue of todoIssues(); track issue.id) {
              <div [cdkDragData]="issue" cdkDrag class="glass-card rounded-xl p-4 cursor-grab active:cursor-grabbing border border-slate-800 hover:border-slate-700/80 bg-slate-900/40 relative group">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span [class]="getTypeBadgeClass(issue.type)">{{ issue.type }}</span>
                  @if (issue.storyPoints) {
                    <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700">{{ issue.storyPoints }} pts</span>
                  }
                </div>
                <h3 class="font-semibold text-slate-200 text-sm group-hover:text-indigo-300 transition-colors">{{ issue.title }}</h3>
                <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ issue.description }}</p>
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                  <span class="text-[10px] text-slate-500">#{{ issue.id }}</span>
                  @if (issue.assignee) {
                    <div class="flex items-center gap-1.5">
                      <img [src]="issue.assignee.avatarUrl" [alt]="issue.assignee.name" class="w-5 h-5 rounded-full ring-1 ring-indigo-500" />
                      <span class="text-[10px] text-slate-400 font-medium">{{ issue.assignee.name }}</span>
                    </div>
                  }
                </div>
              </div>
            } @empty {
              <div class="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-500">
                <span class="text-xs">No issues in To Do</span>
              </div>
            }
          </div>
        </div>

        <div class="glass-panel rounded-2xl p-4 flex flex-col min-h-[600px]">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span class="font-bold text-slate-300 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></span>
              In Progress
            </span>
            <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-400">{{ inProgressIssues().length }}</span>
          </div>
          <div id="InProgress" cdkDropList [cdkDropListData]="inProgressIssues()" (cdkDropListDropped)="onDrop($event)" class="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[650px] p-1">
            @for (issue of inProgressIssues(); track issue.id) {
              <div [cdkDragData]="issue" cdkDrag class="glass-card rounded-xl p-4 cursor-grab active:cursor-grabbing border border-slate-800 hover:border-slate-700/80 bg-slate-900/40 relative group">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span [class]="getTypeBadgeClass(issue.type)">{{ issue.type }}</span>
                  @if (issue.storyPoints) {
                    <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700">{{ issue.storyPoints }} pts</span>
                  }
                </div>
                <h3 class="font-semibold text-slate-200 text-sm group-hover:text-indigo-300 transition-colors">{{ issue.title }}</h3>
                <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ issue.description }}</p>
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                  <span class="text-[10px] text-slate-500">#{{ issue.id }}</span>
                  @if (issue.assignee) {
                    <div class="flex items-center gap-1.5">
                      <img [src]="issue.assignee.avatarUrl" [alt]="issue.assignee.name" class="w-5 h-5 rounded-full ring-1 ring-indigo-500" />
                      <span class="text-[10px] text-slate-400 font-medium">{{ issue.assignee.name }}</span>
                    </div>
                  }
                </div>
              </div>
            } @empty {
              <div class="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-500">
                <span class="text-xs">No active progress</span>
              </div>
            }
          </div>
        </div>

        <div class="glass-panel rounded-2xl p-4 flex flex-col min-h-[600px]">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span class="font-bold text-slate-300 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
              Review
            </span>
            <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-400">{{ reviewIssues().length }}</span>
          </div>
          <div id="Review" cdkDropList [cdkDropListData]="reviewIssues()" (cdkDropListDropped)="onDrop($event)" class="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[650px] p-1">
            @for (issue of reviewIssues(); track issue.id) {
              <div [cdkDragData]="issue" cdkDrag class="glass-card rounded-xl p-4 cursor-grab active:cursor-grabbing border border-slate-800 hover:border-slate-700/80 bg-slate-900/40 relative group">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span [class]="getTypeBadgeClass(issue.type)">{{ issue.type }}</span>
                  @if (issue.storyPoints) {
                    <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700">{{ issue.storyPoints }} pts</span>
                  }
                </div>
                <h3 class="font-semibold text-slate-200 text-sm group-hover:text-indigo-300 transition-colors">{{ issue.title }}</h3>
                <p class="text-xs text-slate-400 mt-1 line-clamp-2">{{ issue.description }}</p>
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                  <span class="text-[10px] text-slate-500">#{{ issue.id }}</span>
                  @if (issue.assignee) {
                    <div class="flex items-center gap-1.5">
                      <img [src]="issue.assignee.avatarUrl" [alt]="issue.assignee.name" class="w-5 h-5 rounded-full ring-1 ring-indigo-500" />
                      <span class="text-[10px] text-slate-400 font-medium">{{ issue.assignee.name }}</span>
                    </div>
                  }
                </div>
              </div>
            } @empty {
              <div class="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-500">
                <span class="text-xs">No issues in review</span>
              </div>
            }
          </div>
        </div>

        <div class="glass-panel rounded-2xl p-4 flex flex-col min-h-[600px]">
          <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span class="font-bold text-slate-300 flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              Done
            </span>
            <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-400">{{ doneIssues().length }}</span>
          </div>
          <div id="Done" cdkDropList [cdkDropListData]="doneIssues()" (cdkDropListDropped)="onDrop($event)" class="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[650px] p-1">
            @for (issue of doneIssues(); track issue.id) {
              <div [cdkDragData]="issue" cdkDrag class="glass-card rounded-xl p-4 cursor-grab active:cursor-grabbing border border-slate-800 hover:border-slate-700/80 bg-slate-900/40 relative group">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span [class]="getTypeBadgeClass(issue.type)">{{ issue.type }}</span>
                  @if (issue.storyPoints) {
                    <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700">{{ issue.storyPoints }} pts</span>
                  }
                </div>
                <h3 class="font-semibold text-slate-200 text-sm group-hover:text-indigo-300 transition-colors line-through opacity-70">{{ issue.title }}</h3>
                <p class="text-xs text-slate-400 mt-1 line-clamp-2 opacity-70">{{ issue.description }}</p>
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                  <span class="text-[10px] text-slate-500">#{{ issue.id }}</span>
                  @if (issue.assignee) {
                    <div class="flex items-center gap-1.5 opacity-75">
                      <img [src]="issue.assignee.avatarUrl" [alt]="issue.assignee.name" class="w-5 h-5 rounded-full ring-1 ring-indigo-500" />
                      <span class="text-[10px] text-slate-400 font-medium">{{ issue.assignee.name }}</span>
                    </div>
                  }
                </div>
              </div>
            } @empty {
              <div class="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-6 text-center text-slate-500">
                <span class="text-xs">No completed issues</span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class KanbanBoardComponent {
  public store = inject(BoardStore);

  private matchesFilter(issue: Issue): boolean {
    const search = this.store.filterSearch().toLowerCase();
    const type = this.store.filterType();
    const assignee = this.store.filterAssignee();

    const matchesSearch = !search || issue.title.toLowerCase().includes(search) || (issue.description && issue.description.toLowerCase().includes(search));
    const matchesType = type === 'All' || issue.type === type;
    const matchesAssignee = assignee === 'All' || (issue.assignee && issue.assignee.id === assignee);
    return !!(matchesSearch && matchesType && matchesAssignee);
  }

  public todoIssues = computed(() => {
    return this.store.issues().filter(i => i.status === 'ToDo' && i.type !== 'Epic' && this.matchesFilter(i));
  });

  public inProgressIssues = computed(() => {
    return this.store.issues().filter(i => i.status === 'InProgress' && i.type !== 'Epic' && this.matchesFilter(i));
  });

  public reviewIssues = computed(() => {
    return this.store.issues().filter(i => i.status === 'Review' && i.type !== 'Epic' && this.matchesFilter(i));
  });

  public doneIssues = computed(() => {
    return this.store.issues().filter(i => i.status === 'Done' && i.type !== 'Epic' && this.matchesFilter(i));
  });

  public onDrop(event: CdkDragDrop<Issue[]>) {
    const issue = event.item.data as Issue;
    const targetStatus = event.container.id as IssueStatus;
    if (issue.status !== targetStatus) {
      this.store.updateIssueStatus(issue.id, targetStatus);
    }
  }

  public getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'Story':
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-purple-500/10 text-purple-400 border border-purple-500/20';
      case 'Task':
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Bug':
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-blue-500/10 text-blue-400 border border-blue-500/20';
    }
  }
}
