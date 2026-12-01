import { useState } from 'react'
import './App.css'

import { ThemeProvider } from "@/components/theme-provider"
import { AppKanban } from '@/components/kanban'
import type { Task } from '@/components/kanban'
import { ModeToggle } from './components/mode_toggle'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ListFilter } from 'lucide-react'

export function InputBasic() {
  return <Input placeholder="Enter text" />
}


function App() {
  const [columns, setColumns] = useState<Record<string, Task[]>>({
    backlog: [
      {
        id: "1",
        title: "Add authentication",
        priority: "high",
        description:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&dpr=2&q=80",
        dueDate: "Jan 10, 2025",
      },
      {
        id: "2",
        title: "Create API endpoints",
        priority: "medium",
        description:
          "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=96&h=96&dpr=2&q=80",
        dueDate: "Jan 15, 2025",
      },
      {
        id: "3",
        title: "Write documentation",
        priority: "low",
        description:
          "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=96&h=96&dpr=2&q=80",
        dueDate: "Jan 20, 2025",
      },
    ],
    inProgress: [
      {
        id: "4",
        title: "Design system updates",
        priority: "high",
        description:
          "https://images.unsplash.com/photo-1485893086445-ed75865251e0?w=96&h=96&dpr=2&q=80",
        dueDate: "Aug 25, 2025",
      },
      {
        id: "5",
        title: "Implement dark mode",
        priority: "medium",
        description:
          "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=96&h=96&dpr=2&q=80",
        dueDate: "Aug 25, 2025",
      },
    ],
    done: [
      {
        id: "7",
        title: "Setup project",
        priority: "high",
        description:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=96&h=96&dpr=2&q=80",
        dueDate: "Sep 25, 2025",
      },
      {
        id: "8",
        title: "Initial commit",
        priority: "low",
        description:
          "https://images.unsplash.com/photo-1543299750-19d1d6297053?w=96&h=96&dpr=2&q=80",
        dueDate: "Sep 20, 2025",
      },
    ],
  })

  /*function groupTasksByStatus(tasks: TaskGet[]): Record<string, TaskGet[]> {
    return tasks.reduce<Record<string, TaskGet[]>>((acc, task) => {
      (acc[task.status] ??= []).push(task);
      return acc;
    }, {});
  }*/


  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <div className="px-4 ...">
          <div className="pt-4 ...">
            <div className="flex justify-end">
              <Input placeholder="Type to search..." className="mx-84 ..." />
              <Button variant="outline" size="icon">
                <ListFilter />
              </Button>
              <ModeToggle />
            </div>
            <div className="pt-4 ...">
              <AppKanban data={columns} />
            </div>
          </div>
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
