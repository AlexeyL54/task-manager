import { useEffect, useState } from 'react'
import './App.css'

import { ThemeProvider } from "@/components/theme-provider"
import { AppKanban } from '@/components/kanban'
import type { Task } from '@/components/kanban'
import { DeleteTaskDialog } from '@/components/delete-task-dialog'
import { ModeToggle } from '@/components/mode-toggle'
import { TaskDialog } from '@/components/task-dialog'
import { CategoryDialog } from '@/components/category-dialog'

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ListFilter, Plus } from 'lucide-react'
import { DropdownMenu, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuContent } from '@/components/ui/dropdown-menu'

import { api } from '@/api/api'
import type { TaskGet, CategoryGet, StatusGet, TaskCreate, CategoryCreate } from '@/api/api'

export function InputBasic() {
  return <Input placeholder="Enter text" />
}


function App() {
  const [serverCategories, setServerCategories] = useState<CategoryGet[]>([])
  const [serverStatuses, setServerStatuses] = useState<StatusGet[]>([])
  const [serverReplies, setServerReplies] = useState<ReplyGet[]>([])
  const [columns, setColumns] = useState<Record<string, Task[]>>({})

  const [serverTasks, setServerTasks] = useState<TaskGet[]>([])
  const [selectedTask, setSelectedTask] = useState<TaskGet | null>(null)

  const [taskDialogIsOpen, setTaskDialogIsOpen] = useState(false)
  const [deleteDialogIsOpen, setDeleteDialogIsOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<TaskGet | null>(null)
  const [categoryDialogIsOpen, setCategoryDialogIsOpen] = useState(false)

  function mapTasksToColumns(
    tasks: TaskGet[],
    categories: CategoryGet[],
    statuses: StatusGet[],
  ): Record<string, Task[]> {
    // Создаём все колонки, даже если в них пока нет задач
    const columns: Record<string, Task[]> = Object.fromEntries(
      statuses.map((status) => [status.name, []])
    )

    // Распределяем задачи по соответствующим колонкам
    tasks.forEach((task) => {
      const mappedTask: Task = {
        id: String(task.id),
        title: task.name,
        description: task.description,
        category:
          categories.find((category) => category.id === task.category_id)?.name ??
          "Без категории",
        created_at: task.created_at,
        deadline: task.deadline ?? undefined,
      }

        ; (columns[task.status] ??= []).push(mappedTask)
    })

    return columns
  }

  async function reloadTasks() {
    const [tasks, categories, statuses] = await Promise.all([
      api.getTasks(),
      api.getCategories(),
      api.getStatuses(),
    ])

    console.log("Tasks:", tasks)
    console.log("Categories:", categories)
    console.log("Statuses:", statuses)

    const mapped = mapTasksToColumns(tasks, categories, statuses)
    console.log("Mapped columns:", mapped)
  }

  async function handleSaveTask(data: TaskCreate) {
    if (selectedTask) {
      await api.updateTask(selectedTask.id, data)
    } else {
      await api.createTask(data)
    }

    await reloadTasks()
    setSelectedTask(null)
  }

  function handleTaskAction(action: 'edit' | 'delete', task: Task) {
    const serverTask = serverTasks.find(
      (item) => String(item.id) === task.id
    )

    if (!serverTask) return

    if (action === 'edit') {
      setSelectedTask(serverTask)
      setTaskDialogIsOpen(true)
    }

    if (action === 'delete') {
      setTaskToDelete(serverTask)
      setDeleteDialogIsOpen(true)
    }
  }

  async function handleDeleteTask() {
    if (!taskToDelete) return

    try {
      await api.deleteTask(taskToDelete.id)
      await reloadTasks()
      setDeleteDialogIsOpen(false)
      setTaskToDelete(null)
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  async function handleCreateCategory(data: CategoryCreate) {
    try {
      await api.createCategory(data)
      await reloadTasks()
    } catch (error) {
      console.error("Error creating category:", error)
      throw error
    }
  }

  useEffect(() => {
    async function loadCategories() {
      try {
        const categories = await api.getCategories()
        setServerCategories(categories)
        await loadTasks(categories)
      } catch (error) {
        console.error("Error while loading categories:", error)
      }
    }

    async function loadTasks(categories: CategoryGet[]) {
      try {
        const [tasks, statuses] = await Promise.all([
          api.getTasks(),
          api.getStatuses(),
        ])
        console.log("Statuses from API:", statuses)
        console.log("Columns before rendering:", mapTasksToColumns(tasks, categories, statuses))
        setServerTasks(tasks)
        setColumns(mapTasksToColumns(tasks, categories, statuses))
      } catch (error) {
        console.error("Error while loading tasks:", error)
      }
    }

    loadCategories()
  }, [])


  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <div className="px-4 ...">
          <div className="pt-4 ...">
            <div className="flex justify-end">

              <Input placeholder="Type to search..." className="mx-84 ..." />

              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Plus className="size-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem
                    onClick={() => {
                      setSelectedTask(null)
                      setTaskDialogIsOpen(true)
                    }}
                  >
                    Создать задачу
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => setCategoryDialogIsOpen(true)}
                  >
                    Создать категорию
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="outline" size="icon">
                <ListFilter />
              </Button>
              <ModeToggle />

            </div>
            <div className="pt-4 ...">

              <AppKanban
                data={columns}
                onTaskAction={handleTaskAction}
              />

              <TaskDialog
                isOpen={taskDialogIsOpen}
                onOpenChange={(open) => {
                  setTaskDialogIsOpen(open)
                  if (!open) setSelectedTask(null)
                }}
                categories={serverCategories}
                task={selectedTask}
                onConfirm={handleSaveTask}
              />

              <DeleteTaskDialog
                isOpen={deleteDialogIsOpen}
                onOpenChange={setDeleteDialogIsOpen}
                targetItemName={taskToDelete?.name ?? "эту задачу"}
                onConfirm={handleDeleteTask}
              />

              <CategoryDialog
                isOpen={categoryDialogIsOpen}
                onOpenChange={setCategoryDialogIsOpen}
                onConfirm={handleCreateCategory}
              />

            </div>
          </div>
        </div>
      </ThemeProvider>
    </>
  )
}

export default App
