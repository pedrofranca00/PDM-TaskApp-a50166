<template>
  <!-- Lista de tarefas a fazer -->
  <div>
    <list-header bgColor="bg-warning">To do</list-header>
    <q-list separator bordered>
      <!-- Renderiza cada tarefa a fazer -->
      <do-task v-for="(task, key) in tasksTodo" :key="key" :task="task" :id="key" />
    </q-list>
  </div>
</template>

<script setup>
// Importa o teu componente de tarefa (DoTask.vue)
import DoTask from 'components/Tasks/DoTask.vue'
// Importa o componente de cabeçalho
import ListHeader from 'components/Shared/ListHeader.vue'

// Recebe o 'getter' tasksTodo como prop da PageTodo.vue
defineProps(['tasksTodo'])
</script>
