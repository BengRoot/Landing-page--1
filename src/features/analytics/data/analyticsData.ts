export type DateRangeKey = '7d' | '30d' | '90d';
export type StreamFilter = 'all' | 'writer' | 'documents' | 'tasks';

export interface ActivityPoint {
  label: string;
  drafts: number;
  documents: number;
  tasksDone: number;
}

export const ANALYTICS_SERIES: Record<DateRangeKey, ActivityPoint[]> = {
  '7d': [
    { label: 'Mon', drafts: 3, documents: 1, tasksDone: 4 },
    { label: 'Tue', drafts: 5, documents: 2, tasksDone: 6 },
    { label: 'Wed', drafts: 4, documents: 3, tasksDone: 5 },
    { label: 'Thu', drafts: 7, documents: 2, tasksDone: 8 },
    { label: 'Fri', drafts: 6, documents: 4, tasksDone: 7 },
    { label: 'Sat', drafts: 2, documents: 1, tasksDone: 3 },
    { label: 'Sun', drafts: 3, documents: 1, tasksDone: 2 },
  ],
  '30d': [
    { label: 'Wk 1', drafts: 14, documents: 6, tasksDone: 18 },
    { label: 'Wk 2', drafts: 19, documents: 9, tasksDone: 22 },
    { label: 'Wk 3', drafts: 17, documents: 11, tasksDone: 25 },
    { label: 'Wk 4', drafts: 24, documents: 13, tasksDone: 29 },
  ],
  '90d': [
    { label: 'Oct', drafts: 48, documents: 21, tasksDone: 64 },
    { label: 'Nov', drafts: 62, documents: 29, tasksDone: 78 },
    { label: 'Dec', drafts: 74, documents: 36, tasksDone: 91 },
  ],
};
