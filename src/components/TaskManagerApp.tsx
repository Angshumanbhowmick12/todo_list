
import { AlertCircle, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useTasks } from '@/hooks/useTasks';
import { useTaskActions } from '@/hooks/useTaskActions';
import { useMemo, useState } from 'react';
import type { Task } from '@/type/type';
import TaskFilter from './TaskFilter';
import TaskItem from './TaskItem';



const TaskManagerApp =() => {

  // selectors 
  const {tasks,filter}=useTasks();

  const{addTask,setFilter}=useTaskActions();
  const[newTaskText,setNewTaskText]=useState('');

  // Computed States(Memoization)
  const pendingTasks=useMemo(()=> tasks.filter(t=>!t.completed).length,[tasks]);
  const completedTasks=useMemo(()=>tasks.filter(t=>t.completed).length,[tasks]);

  const filteredTasks=useMemo(():Task[]=>{
    switch(filter){
      case 'pending':
        return tasks.filter(t=>!t.completed);
      case 'completed':
        return tasks.filter(t=>t.completed);
      case 'all':
      default:
        return tasks;
    }
  },[tasks,filter])

  //task management functions
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText);
      setNewTaskText('');
    }
  };

  return (
    <div className='min-h-screen bg-gray-50 p-4 font-inter'>
        <div className='max-w-4xl mx-auto'>

        {/* Header */}
        <header className='py-8 text-center'>
            <h1 className='text-5xl font-extrabold text-gray-900 mb-2 tracking-tight'>
                Todo List
            </h1>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-5 bg-white rounded-xl shadow-lg border-l-4 border-blue-400">
            <p className="text-sm font-medium text-gray-500">Pending Tasks</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{pendingTasks}</p>
          </div>
          <div className="p-5 bg-white rounded-xl shadow-lg border-l-4 border-green-400">
            <p className="text-sm font-medium text-gray-500">Completed Tasks</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{completedTasks}</p>
          </div>
        </div>

            <form 
            onSubmit={handleAddTask}
            className='mb-8 p-6 bg-white rounded-xl shadow-xl'>
                <div className='flex flex-col sm:flex-row space-y-3 sm:space-y-0 rounded-xl shadow-xl gap-2'>
                  <Input
                  type='text'
                  value={newTaskText}
                  onChange={(e)=> setNewTaskText(e.target.value)}
                  placeholder='What needs to done ?'
                  className='flex-1 p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150'
                  aria-label='New task input'
                  />
                  <Button
                  type='submit'
                  className='px-4 py-3  bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 flex items-center justify-center'
                  aria-label='New task input'
                  >
                    <Plus className='w-5 h-5 mr-2'/>
                    Add Task
                  </Button>
                </div>
             </form>
             {/* filter */}
              <TaskFilter/>

              <section>
                <h2 className='text-2xl font-bold text-gray-800 mt-6 mb-3 border-b pb-1 capitalize'>
                  {filter} Tasks
                </h2>

                {
                  filteredTasks.length ===0 && tasks.length>0 && filter !== 'all' ? (
                    <div className='text-center p-6 bg-white rounded-xl shadow-md border-2 border-dashed border-gray-300'>
                      <p className='text-lg text-gray-500'>
                        No {filter} tasks match the current filter
                      </p>
                      <Button
                      onClick={()=>setFilter('all')}
                      className='mt-3 text-white hover:bg-blue-800 font-medium'
                      >
                      Show All Tasks
                      </Button>

                    </div>
                  ) : (

                    tasks.length === 0 ? (
                      <div className='text-center p-10 bg-white rounded-xl shadow-md'>
                        <AlertCircle className='w-12 h-12 text-gray-400 mx-auto mb-4'/>
                        <p className='text-xl text-gray-600 font-medium'>
                          You currently have no tasks. Add one above!
                        </p>
                      </div>
                    ) : (
                      <div className='space-y-2'>
                        {
                          filteredTasks.map(task =>(
                            <TaskItem key={task.id} task={task}/>
                          ))
                        }
                      </div>
                    )
                  )
                }
              </section>


        </div>

    </div>
  )
}

export default TaskManagerApp;