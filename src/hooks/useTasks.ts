import { TasksContext } from "@/store/contexts";
import type { AppState } from "@/type/type";
import { useContext } from "react";

export const useTasks=():AppState=>{
    const context = useContext(TasksContext);

    if(context===null){
        throw new Error('useTask must be used within a TasksProvider')
    }

    return context;
}