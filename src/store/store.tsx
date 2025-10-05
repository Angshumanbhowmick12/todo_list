import { useEffect, useReducer } from "react";
import { intialState, taskReducer } from "./taskSlice";
import { TasksContext, TasksDispatchContext } from "./contexts";

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
    const [state,dispatch]=useReducer(taskReducer,null,intialState);

    useEffect(()=>{
        try {
            localStorage.setItem('task',JSON.stringify(state.tasks));
        } catch (e) {
            console.error('Could not save tasks to local storage',e);
        }
    },[state.tasks]);

    return (
        <TasksContext.Provider value={state}>
            <TasksDispatchContext.Provider value={dispatch}>
                {children} 
            </TasksDispatchContext.Provider>
        </TasksContext.Provider>
    );
}