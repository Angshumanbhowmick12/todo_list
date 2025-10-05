import TaskManagerApp from "./components/TaskManagerApp"
import { TaskProvider } from "./store/store"


function App() {
 

  return (
    <TaskProvider>
     <TaskManagerApp/>
    </TaskProvider>
  )
}

export default App
