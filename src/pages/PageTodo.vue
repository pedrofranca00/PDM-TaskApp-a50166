<template>
  <q-page class="q-pa-md">
    <div class="row q-mb-lg">
      <!-- Ferramentas de Pesquisa e Ordenação -->
      <search />
      <sort-tasks />
    </div>

    <!-- Lista de Tarefas -->
    <p
      v-if="search && !Object.keys(tasksTodo).length && !Object.keys(tasksCompleted).length"
      class="text-center q-mt-lg"
    >
      No search results.
    </p>
    <!-- Componente para quando não há tarefas -->
    <no-tasks
      v-if="!Object.keys(tasksTodo).length && !search"
      @open-add-dialog="showAddTask = true"
    >
      <!-- Espaço reservado para o slot -->
    </no-tasks>
    <!-- Listas de Tarefas -->
    <tasks-todo v-if="Object.keys(tasksTodo).length" :tasksTodo="tasksTodo" />
    <!-- Lista de Tarefas Concluídas -->
    <tasks-completed
      v-if="Object.keys(tasksCompleted).length"
      :tasksCompleted="tasksCompleted"
      class="q-mt-lg"
    />
    <!-- Botão Flutuante para Adicionar Tarefas -->
    <div class="absolute-bottom text-center q-mb-lg left-0 right-0">
      <!-- Botão Flutuante -->
      <q-btn @click="showAddTask = true" round color="primary" size="24px" icon="add" />
    </div>
    <!-- Diálogo para Adicionar Tarefas -->
    <q-dialog v-model="showAddTask">
      <!-- Componente de Adição de Tarefas -->
      <add-task @close="showAddTask = false" />
      <!-- Fecha o diálogo ao emitir o evento 'close' -->
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useStoreTasks } from 'src/store/store-tasks'

// Imports
import AddTask from 'src/components/Tasks/Models/AddTask.vue'
import TasksTodo from 'src/components/Tasks/TasksTodo.vue'
import TasksCompleted from 'src/components/Tasks/TasksCompleted.vue'
import NoTasks from 'src/components/Tasks/NoTasks.vue'
import Search from 'src/components/Tasks/Tools/SearchTask.vue'
import SortTasks from 'src/components/Tasks/Tools/SortTasks.vue'

// Estado para controlar a exibição do diálogo de adição de tarefas
const showAddTask = ref(false)
// Aceder ao store de tarefas
const tasksStore = useStoreTasks()

//Aceder às tarefas do store
const { tasksTodo, tasksCompleted, search } = storeToRefs(tasksStore)

// Registar componentes
;[TasksTodo, TasksCompleted, NoTasks, Search, AddTask, SortTasks]
</script>

<style>
.q-mt-lg {
  margin-top: 30px;
}
</style>
