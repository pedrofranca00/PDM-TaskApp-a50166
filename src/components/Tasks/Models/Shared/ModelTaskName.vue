<template>
  <div class="row q-mb-sm">
    <!-- Input para o nome da tarefa -->
    <q-input
      outlined
      :model-value="name"
      @update:model-value="(val) => $emit('update:name', val)"
      :rules="[(val) => !!val || 'Field is required']"
      autofocus
      ref="nameInputRef"
      label="Task name"
      class="col"
    >
      <!-- Ícones à direita do input -->
      <template v-slot:append>
        <!-- Ícone de fechar (aparece só se houver nome definido) -->
        <q-icon v-if="name" @click="$emit('update:name', '')" name="close" class="cursor-pointer" />
      </template>
    </q-input>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 1. Recebe a prop 'name' (para o v-model)
defineProps(['name'])

// 2. Define o emit (para o v-model)
defineEmits(['update:name'])

// 3. Cria a ref para o input
const nameInputRef = ref(null)

// 4. Expõe a ref (para que o EditTask.vue possa fazer .validate())
defineExpose({
  nameInputRef,
})
</script>

<style>
.q-mb-sm {
  margin-bottom: 16px;
}
</style>
