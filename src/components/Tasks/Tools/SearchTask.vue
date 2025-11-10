<template>
  <!-- Input de procura -->
  <q-input v-model="searchField" label="Search" class="col" outlined>
    <!-- Ícones à direita do input -->
    <template v-slot:append>
      <!-- Ícone de fechar (aparece só se houver texto no campo) -->
      <q-icon
        v-if="searchField !== ''"
        name="close"
        @click="searchField = ''"
        class="cursor-pointer"
      />
      <!-- Ícone de lupa -->
      <q-icon name="search" />
    </template>
  </q-input>
</template>

<script setup>
// 3. Importar 'computed' do Vue
import { computed } from 'vue'
// 4. Importar a store
import { useStoreTasks } from 'src/store/store-tasks'

// 5. Inicializar a store
const tasksStore = useStoreTasks()

// 6. Criar o 'v-model' de duas vias (get/set)
// Esta é a tradução 1-para-1 do 'computed' do Vuex
const searchField = computed({
  get() {
    return tasksStore.search // Lê o valor do state
  },
  set(value) {
    tasksStore.setSearch(value) // Chama a action para alterar o valor
  },
})
</script>
