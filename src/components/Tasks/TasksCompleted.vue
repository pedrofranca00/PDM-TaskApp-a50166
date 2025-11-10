<template>
  <!-- Lista de tarefas completas -->
  <div>
    <list-header bgColor="bg-positive">Completed</list-header>
    <q-list separator bordered>
      <!-- Renderiza cada tarefa completa -->
      <do-task v-for="(task, key) in tasksCompleted" :key="key" :task="task" :id="key" />
    </q-list>
  </div>
</template>

<script setup>
// Importa o teu componente de tarefa (DoTask.vue)
import DoTask from 'src/components/Tasks/DoTask.vue'
// Importa o componente de cabeçalho
import ListHeader from 'src/components/Shared/ListHeader.vue'

// Recebe o 'getter' tasksCompleted como prop
defineProps(['tasksCompleted'])
</script>
