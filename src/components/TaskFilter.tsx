import { useTaskActions } from "@/hooks/useTaskActions";
import { useTasks } from "@/hooks/useTasks"
import { Button } from "./ui/button";

const TaskFilter:React.FC=()=>{
    const {filter}=useTasks();
    const {setFilter}=useTaskActions();

  const baseClasses = "px-4 py-2 text-sm font-medium rounded-full transition duration-150";
  const activeClasses = "bg-blue-600 text-white shadow-lg";
  const inactiveClasses = "bg-gray-200 text-gray-700 hover:bg-gray-300";


  return (
    <div className='flex justify-center space-x-3 p-4 bg-white rounded-xl shadow-md mb-8'>
        <Button
        onClick={()=>setFilter('all')}
        className={`${baseClasses} ${filter==='all' ? activeClasses : inactiveClasses}`}
        aria-pressed={filter === 'all'}
        >
        All Tasks 
        </Button>
        <Button
        onClick={()=>setFilter('pending')}
        className={`${baseClasses} ${filter === 'pending' ? activeClasses : inactiveClasses}`}
        aria-pressed={filter === 'pending'}
        >
        Pending 
        </Button>
        <Button
        onClick={() => setFilter('completed')}
        className={`${baseClasses} ${filter === 'completed' ? activeClasses : inactiveClasses}`}
        aria-pressed={filter === 'completed'}
        >
        Completed
        </Button>
    </div>
  )
}

export default TaskFilter;