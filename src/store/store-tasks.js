import { defineStore } from 'pinia'
import { uid } from 'quasar'

export const useStoreTasks = defineStore('tasks', {
  // ATIVAR A PERSISTÊNCIA (Local Storage)
  persist: true,

  state: () => ({
    search: '',
    sort: 'name', // 1. ADICIONADO O STATE 'sort'
    tasks: {
      // (As tuas tarefas de teste, ou {} se já as apagaste)
      /* Ex:
      'ID1': {
        name: 'Go to shop',
        completed: false,
        dueDate: '2019/05/12',
        dueTime: '18:30'
      },
      'ID2': {
        name: 'Get bananas',
        completed: false,
        dueDate: '2019/05/13',
        dueTime: '14:00'
      }
      */
    },
  }),

  actions: {
    // ... (updateTask, deleteTask, addTask - ficam iguais)
    updateTask(payload) {
      if (this.tasks[payload.id]) {
        Object.assign(this.tasks[payload.id], payload.updates)
      }
    },
    deleteTask(id) {
      if (this.tasks[id]) {
        delete this.tasks[id]
      }
    },
    addTask(task) {
      const newId = uid()
      this.tasks[newId] = task
    },
    setSearch(value) {
      this.search = value
    },

    // 2. ADICIONADA A AÇÃO 'setSort'
    setSort(value) {
      this.sort = value
    },
  },

  getters: {
    // 3. NOVO GETTER 'tasksSorted' (como no vídeo)
    tasksSorted(state) {
      let tasksSorted = {}
      let keysOrdered = Object.keys(state.tasks)

      keysOrdered.sort((a, b) => {
        // (Adicionei || '' para evitar erros se a data estiver vazia)
        let taskAProp = (state.tasks[a][state.sort] || '').toLowerCase()
        let taskBProp = (state.tasks[b][state.sort] || '').toLowerCase()

        if (taskAProp > taskBProp) return 1
        else if (taskAProp < taskBProp) return -1
        else return 0
      })

      keysOrdered.forEach((key) => {
        tasksSorted[key] = state.tasks[key]
      })

      return tasksSorted
    },

    // 4. GETTER 'tasksFiltered' ATUALIZADO (como no vídeo)
    tasksFiltered(state) {
      // Em vez de 'state.tasks', começa com 'this.tasksSorted'
      let tasksSorted = this.tasksSorted
      let tasksFiltered = {}
      if (state.search) {
        const searchLowerCase = state.search.toLowerCase()
        Object.keys(tasksSorted).forEach(function (key) {
          let task = tasksSorted[key]
          let taskNameLowerCase = task.name.toLowerCase()
          if (taskNameLowerCase.includes(searchLowerCase)) {
            tasksFiltered[key] = task
          }
        })
        return tasksFiltered
      }
      // Se não houver pesquisa, retorna a lista ordenada
      return tasksSorted
    },

    // 5. GETTERS 'tasksTodo' E 'tasksCompleted' ATUALIZADOS
    // (Eles agora usam 'this.tasksFiltered' e já não precisam de
    // fazer a lógica de pesquisa eles próprios)
    tasksTodo() {
      let tasksFiltered = this.tasksFiltered
      let tasks = {}
      Object.keys(tasksFiltered).forEach(function (key) {
        let task = tasksFiltered[key]
        if (!task.completed) {
          tasks[key] = task
        }
      })
      return tasks
    },

    tasksCompleted() {
      let tasksFiltered = this.tasksFiltered
      let tasks = {}
      Object.keys(tasksFiltered).forEach(function (key) {
        let task = tasksFiltered[key]
        if (task.completed) {
          tasks[key] = task
        }
      })
      return tasks
    },
  },
})
