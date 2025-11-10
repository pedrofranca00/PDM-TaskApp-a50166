<template>
  <!-- Layout principal da aplicação -->
  <q-layout view="hHh lpR fFf">
    <q-header elevated>
      <q-toolbar>
        <q-toolbar-title class="absolute-center"> TaskApp </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <!-- Rodapé com abas de navegação -->
    <q-footer>
      <q-tabs>
        <q-route-tab
          v-for="nav in navs"
          :key="nav.label"
          :to="nav.to"
          :icon="nav.icon"
          :label="nav.label"
        />
      </q-tabs>
    </q-footer>

    <!-- Drawer lateral para navegação -->
    <q-drawer
      v-model="leftDrawerOpen"
      :breakpoint="767"
      :width="250"
      bordered
      style="background-color: #4682b4 !important"
    >
      <!-- Lista de navegação no drawer -->
      <q-list dark>
        <q-item-label header>Navigation</q-item-label>

        <!-- Itens de navegação -->
        <q-item
          v-for="nav in navs"
          :key="nav.label"
          :to="nav.to"
          class="text-white"
          exact
          clickable
        >
          <!-- Ícone e rótulo do item de navegação -->
          <q-item-section avatar>
            <q-icon :name="nav.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ nav.label }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <!-- Container principal para as páginas -->
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

// 1. Hook para aceder às funcionalidades do Quasar
const $q = useQuasar()

// 2. Variável reativa para controlar o estado do Drawer (substitui 'data')
// O 'ref' torna a variável reativa. O valor inicial é baseado na plataforma
const leftDrawerOpen = ref($q.platform.is.desktop)

// 3. Constante de dados (não precisa de ser reativa, pois nunca muda)
const navs = [
  {
    label: 'Todo',
    icon: 'list',
    to: '/',
  },
  {
    label: 'Settings',
    icon: 'settings',
    to: '/settings',
  },
]

// Nota: Não precisamos de importar 'openURL' ou de definir 'methods',
// a não ser que estivesses a usar 'openURL' no template, o que não é o caso.
</script>

<style></style>
