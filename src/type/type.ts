
export interface Task{
  id:number;
  text:string;
  completed:boolean;
  isEditing:boolean;
}

export type FilterType= 'all'| 'pending'|'completed';

export interface AppState{
    tasks:Task[];
    nextId:number;
    editingText:string;
    filter:FilterType;
}

