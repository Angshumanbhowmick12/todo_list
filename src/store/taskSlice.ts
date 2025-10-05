import type { AppState, FilterType, Task } from "@/type/type";

export type Action= 
| {type:'task/addTask';payload :string}
| {type:'task/deleteTask';payload :number}
| {type:'task/toggleComplete';payload :number}
| {type:'task/startEdit';payload :{id:number ; currentText:string}}
| {type:'task/updateEditingTask';payload :string}
| {type:'task/saveEdit';payload :number}
| {type:'task/setFilter';payload :FilterType};

export type TaskDispatch=React.Dispatch<Action>;


export const intialState=(): AppState=>{
    try{
        const storedTask=localStorage.getItem('task');
        const tasks:Task[]=storedTask ? JSON.parse(storedTask): [];
        const nextId=tasks.length>0 ? Math.max(...tasks.map(t=>t.id))+1 :1;
         
        return {
            tasks,
            nextId,
            editingText: '',
            filter: 'all'
        }
    }
    catch(e){
        console.error("Could not load state from local storage",e);
        return {
           tasks:[],nextId:1,editingText:'',filter:'all' 
        };
    }
}

export const taskReducer=(state:AppState,action:Action):AppState=>{
    switch(action.type){
        case 'task/addTask':{
            const trimmedText=action.payload.trim();
            if(!trimmedText) return state;

            const newTask:Task={
                id:state.nextId,
                text:trimmedText,
                completed:false,
                isEditing:false,
            };

            return {
                ...state,
                tasks:[...state.tasks,newTask],
                nextId:state.nextId+1,
            };
        }

        case 'task/deleteTask':{
            return {
                ...state,
                tasks:state.tasks.filter(task=>task.id !== action.payload),
            };
        }

        case 'task/toggleComplete':{
            return {
              ...state,
              tasks:state.tasks.map(task =>
                task.id === action.payload ? {...task,completed: !task.completed}:task
              )
            }
        }

        case 'task/startEdit' : {
            const {id,currentText}=action.payload;
            return{
                ...state,
                tasks:state.tasks.map(task =>
                    task.id === id ? { ...task, isEditing:true} :  {...task ,isEditing:false}
                ),
                editingText:currentText
            }
        }
        case 'task/updateEditingTask':{
            return{
                ...state,
                editingText:action.payload
            }
        }
        case 'task/saveEdit':{
            const id = action.payload;
            const trimmedText=state.editingText.trim();

            if(!trimmedText){
                return {
                    ...state,
                    tasks: state.tasks.map(task =>
                    task.id === id ? { ...task, text: trimmedText, isEditing: false } : task
                    ),
                    editingText: '',
                };
            }

            return {
                ...state,
                tasks: state.tasks.map(task =>
                    task.id === id ? { ...task, text: trimmedText, isEditing: false } : task
                ),
                editingText: '',
            };
        }

        case 'task/setFilter':{
            return {
                ...state,
                filter:action.payload
            }
        }

        default:{
            throw Error ('Unknown action: ' + (action as Action).type);
        }
    }
}

