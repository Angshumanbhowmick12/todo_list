import type { Task } from '@/type/type'
import { Button } from './ui/button'
import { CheckCircle, Circle, Edit, Save, Trash2 } from 'lucide-react'
import { Input } from './ui/input'
import { useTasks } from '@/hooks/useTasks'
import { useTaskActions } from '@/hooks/useTaskActions'


interface TaskItemProps{
  task:Task
}

const TaskItem :React.FC<TaskItemProps> = ({ task }) => {

  const {editingText}=useTasks();
  const {toggleComplete,deleteTask,startEdit,updateEditingText,saveEdit}=useTaskActions();

  const handleToggleComplete=()=>{
    toggleComplete(task.id)
  };

  const handleDelete=()=>{
    deleteTask(task.id)
  }

  const handleStartEdit=()=>{
    if (!task.isEditing) {
      startEdit(task.id,task.text)
    }
  }

  const handleSaveEdit=()=>{
    saveEdit(task.id)
  }

  return (
    <div className={`flex items-center p-4 my-2 rounded-lg shadow-md transition-all duration-200 ease-in-out border-l-4 ${
    task.completed 
    ? 'bg-gray-50 border-green-500 hover:bg-gray-100'
    : 'bg-white border-blue-50 hover:shadow-lg'
    }`}>

      <Button 
      onClick={handleToggleComplete}
       className='text-gray-400 bg-neutral-50 hover:text-blue-600 transition duration-150 p-2 rounded-full hover:bg-blue-50 focus:outline-none focus:ring-2 focus: ring-blue-500'
       aria-label={task.completed ? 'Mark as incomplete':'Mark as complete'}
      >
        {
          task.completed ? (
            <CheckCircle className='w-6 h-6 text-green-500'/>
          ): (
            <Circle className='w-6 h-6'/>
          )
        }
      </Button>
      {
        task.isEditing ? (
          <form 
          onSubmit={(e)=>{
             e.preventDefault();
             handleSaveEdit();
            }}
          className='flex-1 mx-4'>
            <Input
            type='text'
            value={editingText || ''}
            onChange={(e)=>updateEditingText(e.target.value)}
            className='w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500'
            autoFocus
            aria-label='Edit task text'
            />
          </form>
        ) : (
          <span className={
            `flex-1 mx-4 text-gray-800 break-words ${
            task.completed ? 'line-through text-gray-500 italic' : 'font-medium'
          }`
          }
          onDoubleClick={handleStartEdit}
          >
            {task.text}
          </span>
        )
      }

      <div className='flex space-x-2 ml-4'>
        {
          task.isEditing ? (
            <Button
             onClick={handleSaveEdit} 
             className='p-2 text-white bg-green-500 rounded-lg hover:bg-green-600 transition duration-150 shadow-md focus:outline-none focus:ring-2 focus:ring-green-500'
             aria-label='Save task edit'
            >
              <Save className='w-5 h-5'/>
            </Button>
          ) : (
            <Button 
            onClick={handleStartEdit}
            className='p-2 text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-100 transition duration-150 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500'
            aria-label="Edit task"
            >
              <Edit className='w-5 h-5'/>
            </Button>
          )
        }

        <Button 
        onClick={handleDelete}
        className='p-2 text-white bg-red-500 rounded-lg hover:bg-red-600 transition duration-150 shadow-md focus:outline-none focus:ring-2 focus:ring-red-500'
        aria-label='Delete task'
        >
          <Trash2 className='w-5 h-5'/>
        </Button>
      </div>

    </div>
  )
}

export default TaskItem