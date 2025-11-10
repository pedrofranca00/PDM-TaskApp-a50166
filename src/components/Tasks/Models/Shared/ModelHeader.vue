<template>
  <q-card-section class="row">
    <div class="text-h6"><slot></slot></div>
    <q-space />
    <!-- Botão de fechar o modal -->
    <q-btn v-close-popup flat round dense icon="close" />
  </q-card-section>
</template>

<script setup>
// Não precisa de script, é só template
</script>
