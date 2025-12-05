export interface ItemsData {
  id: number;
  date: string;
  content: string;
  isDone: boolean;
  priority: number;
  remark: string;
  includedInReport: boolean;
}

export interface ItemsListData {
  items: ItemsData[];
}
