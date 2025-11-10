<template>
  <div class="row q-mb-sm">
    <!-- Input para a data de vencimento -->
    <q-input
      outlined
      label="Due date"
      :model-value="dueDate"
      @update:model-value="(val) => $emit('update:dueDate', val)"
    >
      <!-- Ícones à direita do input -->
      <template v-slot:append>
        <!-- Ícone de fechar (aparece só se houver data definida) -->
        <q-icon v-if="dueDate" @click="$emit('clear')" name="close" class="cursor-pointer" />
        <!-- Ícone de calendário que abre o date picker -->
        <q-icon name="event" class="cursor-pointer">
          <!-- Popup proxy que contém o date picker -->
          <q-popup-proxy cover transition-show="scale" transition-hide="scale">
            <!-- Date picker do Quasar -->
            <q-date
              :model-value="dueDate"
              @update:model-value="(val) => $emit('update:dueDate', val)"
            >
              <!-- Botão OK para fechar o date picker -->
              <div class="row items-center justify-end">
                <q-btn v-close-popup label="OK" color="primary" flat />
              </div>
            </q-date>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
  </div>
</template>

<script setup>
// Define as props (para o v-model) e os emits
defineProps(['dueDate'])
defineEmits(['update:dueDate', 'clear'])
</script>

<style>
.q-mb-sm {
  margin-bottom: 16px;
}
</style>
