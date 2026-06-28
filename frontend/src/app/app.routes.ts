import { Routes } from '@angular/router';
import { KanbanBoardComponent } from './components/kanban-board/kanban-board.component';
import { BacklogComponent } from './components/backlog/backlog.component';
import { SprintDashboardComponent } from './components/sprint-dashboard/sprint-dashboard.component';

export const routes: Routes = [
  { path: 'board', component: KanbanBoardComponent },
  { path: 'backlog', component: BacklogComponent },
  { path: 'dashboard', component: SprintDashboardComponent },
  { path: '', redirectTo: 'board', pathMatch: 'full' }
];
