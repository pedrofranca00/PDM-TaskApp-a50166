<template>
  <!-- Select para ordenar as tarefas -->
  <q-select
    v-model="sortBy"
    :options="options"
    label="Sort by"
    class="col q-ml-sm"
    filled
    stack-label
    emit-value
    map-options
  />
</template>

<script setup>
// 2. Importar 'computed' e a store
import { computed } from 'vue'
import { useStoreTasks } from 'src/store/store-tasks'

// 3. Inicializar a store
const tasksStore = useStoreTasks()

// 4. Definir as opções
const options = [
  {
    label: 'Name',
    value: 'name',
  },
  {
    label: 'Date',
    value: 'dueDate',
  },
]

// 5. Criar o 'v-model' de duas vias
const sortBy = computed({
  get() {
    return tasksStore.sort // Lê o valor do state
  },
  set(value) {
    tasksStore.setSort(value) // Chama a action para alterar o valor
  },
})
</script>

<style scoped>
.q-select {
  flex: 0 0 112px;
}
</style>
