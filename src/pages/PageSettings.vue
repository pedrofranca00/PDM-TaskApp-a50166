<template>
  <!-- Página de Configurações da Aplicação -->
  <q-page padding>
    <q-list bordered padding class="q-mb-md">
      <q-item-label header>Aparência</q-item-label>

      <q-item tag="label" v-ripple>
        <q-item-section>
          <q-item-label>Modo Escuro</q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-toggle
            color="primary"
            :model-value="$q.dark.isActive"
            @update:model-value="(val) => $q.dark.set(val)"
          />
        </q-item-section>
      </q-item>
    </q-list>

    <q-list bordered padding>
      <q-item-label header>Sobre</q-item-label>
      <q-item>
        <q-item-section>
          <q-item-label>Versão da App</q-item-label>
          <q-item-label caption>1.0.0 (HabitApp)</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup>
// 1. Precisamos do 'useQuasar' para aceder ao $q
import { useQuasar } from 'quasar'

// 2. Inicializa o $q
const $q = useQuasar()

// Este componente ('PageSettings') usa o hook 'useQuasar'
// para aceder ao estado global do Quasar ($q).
// O 'q-toggle' usa o '$q.dark.isActive' para saber o estado atual
// e chama '$q.dark.set(val)' para o alterar e guardá-lo.
</script>

<style>
/* Um pequeno espaço entre as listas */
.q-mb-md {
  margin-bottom: 16px;
}
</style>
