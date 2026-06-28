import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardStore } from '../../core/store/board.store';
import { Issue } from '../../core/models';

@Component({
  selector: 'app-backlog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <div class="mb-8">
        <h1 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">Project Backlog</h1>
        <p class="text-slate-400 text-sm mt-1">Deeply nested issue hierarchy (Epics > Stories > Tasks/Bugs) with real-time filtering</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80 glass-panel">
        <div class="lg:col-span-2">
          <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Search Backlog</label>
          <input type="text" [value]="store.filterSearch()" (input)="onSearchInput($event)" placeholder="Search by title or description..." class="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700/80 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 transition-all outline-none" />
        </div>
        <div>
          <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Filter Type</label>
          <select [value]="store.filterType()" (change)="onTypeChange($event)" class="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700/80 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-300 transition-all outline-none">
            <option value="All">All Types</option>
            <option value="Epic">Epics</option>
            <option value="Story">Stories</option>
            <option value="Task">Tasks</option>
            <option value="Bug">Bugs</option>
          </select>
        </div>
        <div>
          <label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Filter Assignee</label>
          <select [value]="store.filterAssignee()" (change)="onAssigneeChange($event)" class="w-full bg-slate-950/80 border border-slate-800 hover:border-slate-700/80 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-sm text-slate-300 transition-all outline-none">
            <option value="All">All Assignees</option>
            <option value="u1">Sophia Chen</option>
            <option value="u2">Alex Rivera</option>
            <option value="u3">Marcus Vance</option>
          </select>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        @for (epic of store.backlogEpics(); track epic.id) {
          <div class="glass-panel border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20">
            <div class="flex items-center justify-between p-4 bg-slate-900/30 hover:bg-slate-900/50 transition-colors cursor-pointer" (click)="toggleExpand(epic.id)">
              <div class="flex items-center gap-3">
                <span class="text-slate-500 text-xs w-4">
                  @if (isExpanded(epic.id)) {
                    ▼
                  } @else {
                    ▶
                  }
                </span>
                <span class="px-2 py-0.5 text-[10px] font-extrabold rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">EPIC</span>
                <span class="font-semibold text-slate-200 text-sm md:text-base">{{ epic.title }}</span>
              </div>
              <div class="flex items-center gap-4">
                <span [class]="getStatusClass(epic.status)">{{ epic.status }}</span>
                <span class="text-xs text-slate-500 font-mono">#{{ epic.id }}</span>
              </div>
            </div>

            @if (isExpanded(epic.id)) {
              <div class="border-t border-slate-850/80 bg-slate-950/40 p-2 flex flex-col gap-2 pl-6 md:pl-10">
                @for (story of epic.stories; track story.id) {
                  <div class="border border-slate-800/60 rounded-xl overflow-hidden bg-slate-900/20">
                    <div class="flex items-center justify-between p-3 hover:bg-slate-900/40 cursor-pointer" (click)="toggleExpand(story.id)">
                      <div class="flex items-center gap-3">
                        <span class="text-slate-600 text-[10px] w-3">
                          @if (isExpanded(story.id)) {
                            ▼
                          } @else {
                            ▶
                          }
                        </span>
                        <span class="px-2 py-0.5 text-[9px] font-extrabold rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">STORY</span>
                        <span class="font-medium text-slate-300 text-sm">{{ story.title }}</span>
                      </div>
                      <div class="flex items-center gap-3">
                        @if (story.storyPoints) {
                          <span class="px-1.5 py-0.5 text-[9px] font-bold bg-slate-800 text-slate-400 rounded-md border border-slate-700">{{ story.storyPoints }} SP</span>
                        }
                        @if (story.assignee) {
                          <div class="flex items-center gap-1">
                            <img [src]="story.assignee.avatarUrl" [alt]="story.assignee.name" class="w-4 h-4 rounded-full" />
                            <span class="text-[10px] text-slate-400 hidden sm:inline">{{ story.assignee.name }}</span>
                          </div>
                        }
                        <span [class]="getStatusClass(story.status)">{{ story.status }}</span>
                      </div>
                    </div>

                    @if (isExpanded(story.id)) {
                      <div class="border-t border-slate-800/40 bg-slate-950/60 p-2 flex flex-col gap-1.5 pl-6 md:pl-10">
                        @for (sub of story.subtasks; track sub.id) {
                          <div class="flex items-center justify-between p-2 hover:bg-slate-900/20 rounded-lg border border-slate-850 bg-slate-900/10">
                            <div class="flex items-center gap-3">
                              <span [class]="getTypeBadgeClass(sub.type)">{{ sub.type }}</span>
                              <span class="text-slate-300 text-xs">{{ sub.title }}</span>
                            </div>
                            <div class="flex items-center gap-3">
                              @if (sub.assignee) {
                                <div class="flex items-center gap-1">
                                  <img [src]="sub.assignee.avatarUrl" [alt]="sub.assignee.name" class="w-3.5 h-3.5 rounded-full" />
                                  <span class="text-[9px] text-slate-500 hidden sm:inline">{{ sub.assignee.name }}</span>
                                </div>
                              }
                              <span [class]="getStatusClass(sub.status)">{{ sub.status }}</span>
                            </div>
                          </div>
                        } @empty {
                          <div class="text-[10px] text-slate-600 p-2 italic">No tasks or bugs defined for this story.</div>
                        }
                      </div>
                    }
                  </div>
                } @empty {
                  <div class="text-xs text-slate-500 p-4 text-center italic">No stories linked to this epic.</div>
                }
              </div>
            }
          </div>
        }
      </div>

      @if (store.orphanStories().length > 0) {
        <div class="mt-8">
          <div class="flex items-center gap-2 mb-4">
            <span class="w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.5)]"></span>
            <h2 class="text-lg font-bold text-slate-300">Independent Stories</h2>
          </div>
          <div class="flex flex-col gap-4">
            @for (story of store.orphanStories(); track story.id) {
              <div class="border border-slate-850 rounded-2xl overflow-hidden bg-slate-950/20 glass-panel">
                <div class="flex items-center justify-between p-4 bg-slate-900/30 hover:bg-slate-900/50 transition-colors cursor-pointer" (click)="toggleExpand(story.id)">
                  <div class="flex items-center gap-3">
                    <span class="text-slate-500 text-xs w-4">
                      @if (isExpanded(story.id)) {
                        ▼
                      } @else {
                        ▶
                      }
                    </span>
                    <span class="px-2 py-0.5 text-[10px] font-extrabold rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">STORY</span>
                    <span class="font-semibold text-slate-200 text-sm">{{ story.title }}</span>
                  </div>
                  <div class="flex items-center gap-4">
                    @if (story.storyPoints) {
                      <span class="px-2 py-0.5 text-[10px] font-bold bg-slate-800 text-slate-400 rounded-md border border-slate-700">{{ story.storyPoints }} SP</span>
                    }
                    @if (story.assignee) {
                      <div class="flex items-center gap-1.5">
                        <img [src]="story.assignee.avatarUrl" [alt]="story.assignee.name" class="w-4 h-4 rounded-full" />
                        <span class="text-[10px] text-slate-400 hidden sm:inline">{{ story.assignee.name }}</span>
                      </div>
                    }
                    <span [class]="getStatusClass(story.status)">{{ story.status }}</span>
                    <span class="text-xs text-slate-500 font-mono">#{{ story.id }}</span>
                  </div>
                </div>

                @if (isExpanded(story.id)) {
                  <div class="border-t border-slate-850/80 bg-slate-950/40 p-3 flex flex-col gap-1.5 pl-6 md:pl-10">
                    @for (sub of story.subtasks; track sub.id) {
                      <div class="flex items-center justify-between p-2.5 hover:bg-slate-900/20 rounded-xl border border-slate-800/80 bg-slate-900/10">
                        <div class="flex items-center gap-3">
                          <span [class]="getTypeBadgeClass(sub.type)">{{ sub.type }}</span>
                          <span class="text-slate-300 text-xs">{{ sub.title }}</span>
                        </div>
                        <div class="flex items-center gap-3">
                          @if (sub.assignee) {
                            <div class="flex items-center gap-1.5">
                              <img [src]="sub.assignee.avatarUrl" [alt]="sub.assignee.name" class="w-4.5 h-4.5 rounded-full" />
                              <span class="text-[10px] text-slate-500 hidden sm:inline">{{ sub.assignee.name }}</span>
                            </div>
                          }
                          <span [class]="getStatusClass(sub.status)">{{ sub.status }}</span>
                        </div>
                      </div>
                    } @empty {
                      <div class="text-[10px] text-slate-600 p-2 italic">No tasks or bugs defined for this story.</div>
                    }
                  </div>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class BacklogComponent {
  public store = inject(BoardStore);

  private expandedIds = new Set<string>();

  public toggleExpand(id: string) {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
  }

  public isExpanded(id: string): boolean {
    return this.expandedIds.has(id);
  }

  public onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.store.setSearch(input.value);
  }

  public onTypeChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.store.setType(select.value);
  }

  public onAssigneeChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.store.setAssignee(select.value);
  }

  public getStatusClass(status: string): string {
    switch (status) {
      case 'Done':
        return 'px-2 py-0.5 text-[9px] font-bold rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Review':
        return 'px-2 py-0.5 text-[9px] font-bold rounded bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'InProgress':
        return 'px-2 py-0.5 text-[9px] font-bold rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      default:
        return 'px-2 py-0.5 text-[9px] font-bold rounded bg-slate-800 text-slate-400 border border-slate-700';
    }
  }

  public getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'Task':
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Bug':
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'px-2 py-0.5 text-[9px] font-bold uppercase rounded bg-blue-500/10 text-blue-400 border border-blue-500/20';
    }
  }
}
