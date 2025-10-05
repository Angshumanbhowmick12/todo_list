import type { AppState } from "@/type/type";
import { createContext } from "react";
import type { TaskDispatch } from "./taskSlice";

export const TasksContext = createContext<AppState | null>(null);
export const TasksDispatchContext = createContext<TaskDispatch | null>(null);
