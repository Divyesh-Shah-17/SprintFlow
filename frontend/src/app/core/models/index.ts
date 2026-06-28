export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
}

export type IssueType = 'Epic' | 'Story' | 'Task' | 'Bug';
export type IssueStatus = 'ToDo' | 'InProgress' | 'Review' | 'Done';

export interface Issue {
  id: string;
  title: string;
  description?: string;
  type: IssueType;
  status: IssueStatus;
  storyPoints?: number;
  assignee?: User;
  parentId?: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  issueTitle: string;
  issueId: string;
}

export interface BurndownData {
  day: string;
  ideal: number;
  actual: number;
}
