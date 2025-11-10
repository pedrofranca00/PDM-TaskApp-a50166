<template>
  <q-banner dense inline-actions :class="bgColor" class="list-header text-white text-center">
    <span class="text-bold text-subtitle1"><slot></slot></span>
  </q-banner>
</template>

<script setup>
// Declara que este componente espera receber uma 'prop' chamada 'bgColor'
// do componente pai (TasksTodo.vue ou TasksCompleted.vue).
defineProps(['bgColor'])
</script>

<style>
/* Esta regra CSS aplica-se a qualquer elemento com a classe 'list-header'
  (que é o nosso q-banner lá em cima).
*/
.list-header {
  /* Arredonda os cantos superiores do banner. */
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}
</style>
