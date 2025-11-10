<template>
  <q-banner class="bg-surface">
    <!-- Ícone de check -->
    <template v-slot:avatar>
      <q-icon name="check" color="primary" />
    </template>
    No tasks to do today!
    <template v-slot:action>
      <!-- Botão para abrir o diálogo de adicionar tarefa -->
      <q-btn @click="$emit('openAddDialog')" flat color="primary" label="Add Task" />
    </template>
  </q-banner>
</template>

<script setup>
/* Define o emit para abrir o diálogo de adicionar tarefa */
defineEmits(['openAddDialog'])
</script>

<style scoped></style>
