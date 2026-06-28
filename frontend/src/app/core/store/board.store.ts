import { Injectable, inject, signal, computed } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import * as signalR from '@microsoft/signalr';
import { Issue, IssueStatus, ActivityLog } from '../models';

const GET_ISSUES = gql`
  query GetIssues {
    issues {
      id
      title
      description
      type
      status
      storyPoints
      parentId
      assignee {
        id
        name
        avatarUrl
      }
    }
  }
`;

const UPDATE_ISSUE_STATUS = gql`
  mutation UpdateIssueStatus($id: ID!, $status: String!) {
    updateIssueStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

const MOCK_ISSUES: Issue[] = [
  { id: '1', title: 'SprintFlow Dark Mode UI Refinement', description: 'Design and polish the dashboard glassmorphic theme.', type: 'Epic', status: 'InProgress' },
  { id: '2', title: 'Apollo Client & State Store Integration', description: 'Integrate Apollo Angular with Angular Signals state.', type: 'Story', status: 'InProgress', storyPoints: 5, parentId: '1', assignee: { id: 'u1', name: 'Sophia Chen', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' } },
  { id: '3', title: 'Drag & Drop Kanban Implementation', description: 'Integrate Angular CDK drag-and-drop with optimistic updates.', type: 'Story', status: 'ToDo', storyPoints: 8, parentId: '1', assignee: { id: 'u2', name: 'Alex Rivera', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' } },
  { id: '4', title: 'CDK Drag Drop Import & Styles', description: 'Import DragDropModule and style placeholders.', type: 'Task', status: 'InProgress', storyPoints: 2, parentId: '3', assignee: { id: 'u2', name: 'Alex Rivera', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' } },
  { id: '5', title: 'Fix CSS Grid Alignment on Board', description: 'Correct alignment issues in Kanban column layout.', type: 'Bug', status: 'Review', storyPoints: 1, parentId: '3', assignee: { id: 'u1', name: 'Sophia Chen', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' } },
  { id: '6', title: 'SignalR Integration for Real-time Ticker', description: 'Establish SignalR hub connection for activities.', type: 'Story', status: 'Done', storyPoints: 3, parentId: '1', assignee: { id: 'u3', name: 'Marcus Vance', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' } },
  { id: '7', title: 'Burndown Chart SVG Rendering', description: 'Create dynamic SVG line charts for sprint velocity.', type: 'Story', status: 'ToDo', storyPoints: 5, assignee: { id: 'u3', name: 'Marcus Vance', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' } }
];

@Injectable({
  providedIn: 'root'
})
export class BoardStore {
  private apollo = inject(Apollo);

  private _issues = signal<Issue[]>(MOCK_ISSUES);
  private _activities = signal<ActivityLog[]>([]);
  private _filterSearch = signal<string>('');
  private _filterType = signal<string>('All');
  private _filterAssignee = signal<string>('All');
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);

  private _notifications = signal<{ id: string; message: string; type: 'success' | 'error' | 'info' }[]>([]);

  public issues = this._issues.asReadonly();
  public activities = this._activities.asReadonly();
  public filterSearch = this._filterSearch.asReadonly();
  public filterType = this._filterType.asReadonly();
  public filterAssignee = this._filterAssignee.asReadonly();
  public loading = this._loading.asReadonly();
  public error = this._error.asReadonly();
  public notifications = this._notifications.asReadonly();

  private hubConnection!: signalR.HubConnection;

  constructor() {
    this.fetchIssues();
    this.initSignalR();
  }

  public setSearch(search: string) {
    this._filterSearch.set(search);
  }

  public setType(type: string) {
    this._filterType.set(type);
  }

  public setAssignee(assigneeId: string) {
    this._filterAssignee.set(assigneeId);
  }

  public addNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    const id = Math.random().toString();
    this._notifications.update(n => [...n, { id, message, type }]);
    setTimeout(() => {
      this.clearNotification(id);
    }, 5000);
  }

  public clearNotification(id: string) {
    this._notifications.update(n => n.filter(item => item.id !== id));
  }

  public fetchIssues() {
    this._loading.set(true);
    this.apollo.query<{ issues: Issue[] }>({
      query: GET_ISSUES,
      errorPolicy: 'all'
    }).subscribe({
      next: (result) => {
        if (result.data && result.data.issues && result.data.issues.length > 0) {
          this._issues.set(result.data.issues);
        }
        this._loading.set(false);
      },
      error: (err) => {
        this._error.set(err.message);
        this._loading.set(false);
      }
    });
  }

  public updateIssueStatus(issueId: string, newStatus: IssueStatus) {
    const previousIssues = this._issues();
    const issueToUpdate = previousIssues.find(i => i.id === issueId);
    if (!issueToUpdate) return;

    this._issues.update(issues =>
      issues.map(item => item.id === issueId ? { ...item, status: newStatus } : item)
    );

    this.addNotification(`Moving "${issueToUpdate.title}" to ${newStatus}`, 'info');

    this.apollo.mutate({
      mutation: UPDATE_ISSUE_STATUS,
      variables: { id: issueId, status: newStatus }
    }).subscribe({
      next: () => {
        this.addNotification(`"${issueToUpdate.title}" updated to ${newStatus}`, 'success');
        this.addActivity({
          id: Math.random().toString(),
          timestamp: new Date().toLocaleTimeString(),
          user: 'You',
          action: `moved to ${newStatus}`,
          issueTitle: issueToUpdate.title,
          issueId
        });
      },
      error: () => {
        this._issues.set(previousIssues);
        this.addNotification(`Error updating "${issueToUpdate.title}". Rolled back.`, 'error');
      }
    });
  }

  public addActivity(activity: ActivityLog) {
    this._activities.update(list => [activity, ...list].slice(0, 50));
  }

  private initSignalR() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5200/activityHub')
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start()
      .then(() => {
        this.hubConnection.on('ReceiveActivity', (activity: ActivityLog) => {
          this.addActivity(activity);
        });
      })
      .catch(() => {
        this.simulateActivities();
      });
  }

  private simulateActivities() {
    const users = ['Sophia Chen', 'Alex Rivera', 'Marcus Vance'];
    const actions = ['moved to In Progress', 'completed task', 'added comment', 'updated status to Review'];
    const issues = ['SprintFlow Dark Mode UI Refinement', 'Apollo Client Integration', 'Drag & Drop Kanban', 'Burndown Chart SVG Rendering'];

    setInterval(() => {
      const user = users[Math.floor(Math.random() * users.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const issue = issues[Math.floor(Math.random() * issues.length)];
      const randomActivity: ActivityLog = {
        id: Math.random().toString(),
        timestamp: new Date().toLocaleTimeString(),
        user,
        action,
        issueTitle: issue,
        issueId: 'mock'
      };
      this.addActivity(randomActivity);
    }, 15000);
  }

  public backlogEpics = computed(() => {
    const allIssues = this._issues();
    const search = this._filterSearch().toLowerCase();
    const type = this._filterType();
    const assignee = this._filterAssignee();

    const matchesFilter = (issue: Issue): boolean => {
      const matchesSearch = !search || issue.title.toLowerCase().includes(search) || (issue.description && issue.description.toLowerCase().includes(search));
      const matchesType = type === 'All' || issue.type === type;
      const matchesAssignee = assignee === 'All' || (issue.assignee && issue.assignee.id === assignee);
      return !!(matchesSearch && matchesType && matchesAssignee);
    };

    const epics = allIssues.filter(i => i.type === 'Epic');
    const stories = allIssues.filter(i => i.type === 'Story');
    const tasksAndBugs = allIssues.filter(i => i.type === 'Task' || i.type === 'Bug');

    return epics.map(epic => {
      const epicStories = stories.filter(s => s.parentId === epic.id).map(story => {
        const storyTasks = tasksAndBugs.filter(t => t.parentId === story.id && matchesFilter(t));
        const matchesStory = matchesFilter(story) || storyTasks.length > 0;
        return {
          ...story,
          subtasks: storyTasks,
          visible: matchesStory
        };
      }).filter(s => s.visible);

      const matchesEpic = matchesFilter(epic) || epicStories.length > 0;
      return {
        ...epic,
        stories: epicStories,
        visible: matchesEpic
      };
    }).filter(e => e.visible);
  });

  public orphanStories = computed(() => {
    const allIssues = this._issues();
    const search = this._filterSearch().toLowerCase();
    const type = this._filterType();
    const assignee = this._filterAssignee();

    const matchesFilter = (issue: Issue): boolean => {
      const matchesSearch = !search || issue.title.toLowerCase().includes(search) || (issue.description && issue.description.toLowerCase().includes(search));
      const matchesType = type === 'All' || issue.type === type;
      const matchesAssignee = assignee === 'All' || (issue.assignee && issue.assignee.id === assignee);
      return !!(matchesSearch && matchesType && matchesAssignee);
    };

    const epics = allIssues.filter(i => i.type === 'Epic');
    const stories = allIssues.filter(i => i.type === 'Story');
    const tasksAndBugs = allIssues.filter(i => i.type === 'Task' || i.type === 'Bug');

    const epicIds = new Set(epics.map(e => e.id));
    const orphanStoriesList = stories.filter(s => !s.parentId || !epicIds.has(s.parentId));

    return orphanStoriesList.map(story => {
      const storyTasks = tasksAndBugs.filter(t => t.parentId === story.id && matchesFilter(t));
      const matchesStory = matchesFilter(story) || storyTasks.length > 0;
      return {
        ...story,
        subtasks: storyTasks,
        visible: matchesStory
      };
    }).filter(s => s.visible);
  });
}
