import { TasksDispatchContext } from "@/store/contexts";
import type { FilterType } from "@/type/type";
import { useContext, useMemo } from "react";

export const useTaskActions = () => {
  const dispatch = useContext(TasksDispatchContext);
  if (dispatch === null) {
    throw new Error('useTaskActions must be used within a TasksProvider');
  }

  const actions = useMemo(() => ({
    // RTK-like action creators:
    addTask: (text: string) => dispatch({ type: 'task/addTask', payload: text }),
    deleteTask: (id: number) => dispatch({ type: 'task/deleteTask', payload: id }),
    toggleComplete: (id: number) => dispatch({ type: 'task/toggleComplete', payload: id }),
    startEdit: (id: number, currentText: string) => dispatch({ type: 'task/startEdit', payload: { id, currentText } }),
    updateEditingText: (text: string) => dispatch({ type: 'task/updateEditingTask', payload: text }),
    saveEdit: (id: number) => dispatch({ type: 'task/saveEdit', payload: id }),
    setFilter: (filter: FilterType) => dispatch({ type: 'task/setFilter', payload: filter }),
  }), [dispatch]);

  return actions;
};
