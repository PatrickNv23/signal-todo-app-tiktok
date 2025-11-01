export type FilterType = FilterValue.All | FilterValue.Pending | FilterValue.Completed;

export enum FilterValue {
  All = 'all',
  Pending = 'pending',
  Completed = 'completed'
}