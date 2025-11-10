<template>
  <div class="row q-mb-sm">
    <!-- Input para a hora de vencimento -->
    <q-input
      outlined
      label="Due time"
      :model-value="dueTime"
      @update:model-value="(val) => $emit('update:dueTime', val)"
      class="col"
    >
      <!-- Ícones à direita do input -->
      <template v-slot:append>
        <!-- Ícone de fechar (aparece só se houver hora definida) -->
        <q-icon
          v-if="dueTime"
          @click="$emit('update:dueTime', '')"
          name="close"
          class="cursor-pointer"
        />
        <!-- Ícone de relógio que abre o time picker -->
        <q-icon name="access_time" class="cursor-pointer">
          <!-- Popup proxy que contém o time picker -->
          <q-popup-proxy cover transition-show="scale" transition-hide="scale">
            <!-- Time picker do Quasar -->
            <q-time
              :model-value="dueTime"
              @update:model-value="(val) => $emit('update:dueTime', val)"
            >
              <!-- Botão OK para fechar o time picker -->
              <div class="row items-center justify-end">
                <!-- Botão OK para fechar o date picker -->
                <q-btn v-close-popup label="OK" color="primary" flat />
              </div>
            </q-time>
          </q-popup-proxy>
        </q-icon>
      </template>
    </q-input>
  </div>
</template>

<script setup>
// Define as props (para o v-model) e os emits
defineProps(['dueTime'])
defineEmits(['update:dueTime'])
</script>

<style>
.q-mb-sm {
  margin-bottom: 16px;
}
</style>
