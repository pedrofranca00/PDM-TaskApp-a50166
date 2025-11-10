<template>
  <!-- Item que representa uma tarefa na lista -->
  <q-item
    @click="tasksStore.updateTask({ id: id, updates: { completed: !task.completed } })"
    :class="!task.completed ? 'bg-warning' : 'bg-positive'"
    clickable
    v-ripple
  >
    <!-- Checkbox à esquerda -->
    <q-item-section side top>
      <!-- Checkbox que mostra se a tarefa está completa ou não -->
      <q-checkbox :model-value="task.completed" class="no-pointer-events" />
    </q-item-section>

    <!-- Nome da tarefa -->
    <q-item-section>
      <!-- Se a tarefa estiver completa, risca o texto -->
      <q-item-label :class="{ 'text-strikethrough': task.completed }">
        {{ task.name }}
      </q-item-label>
    </q-item-section>

    <!-- Data e hora de vencimento, se existirem -->
    <q-item-section side v-if="task.dueDate">
      <div class="row">
        <div class="column justify-center">
          <q-icon name="event" size="18px" class="q-mr-xs" />
        </div>
        <div class="column">
          <!-- Data e hora de vencimento -->
          <q-item-label class="row justify-end" caption>{{ task.dueDate }}</q-item-label>
          <!-- Hora de vencimento (só se estiver definida) -->
          <q-item-label class="row justify-end" caption>
            <small>{{ task.dueTime }}</small>
          </q-item-label>
        </div>
      </div>
    </q-item-section>

    <!-- Botões de editar e apagar -->
    <q-item-section side>
      <div class="row">
        <!-- Botão de editar (abre o modal) e apagar (abre o diálogo de confirmação) -->
        <q-btn @click.stop="showEditTask = true" flat round dense color="primary" icon="edit" />
        <!-- Botão de apagar -->
        <q-btn @click.stop="promptToDelete(id)" flat round dense color="red" icon="delete" />
      </div>
    </q-item-section>

    <!-- Diálogo modal para editar a tarefa -->
    <q-dialog v-model="showEditTask">
      <!-- Componente EditTask carregado "preguiçosamente" -->
      <edit-task @close="showEditTask = false" :task="task" :id="id" />
    </q-dialog>
  </q-item>
</template>

<script setup>
// Importa 'ref' (para variáveis reativas) e 'defineAsyncComponent' (para carregar o EditTask só quando é preciso)
import { ref, defineAsyncComponent } from 'vue'
// Importa a store Pinia para aceder às actions (updateTask, deleteTask)
import { useStoreTasks } from 'src/store/store-tasks'
// Importa o 'useQuasar' para aceder a plugins, como o $q.dialog
import { useQuasar } from 'quasar'

// 1. Definir as "props" que este componente recebe do Pai (TasksTodo/TasksCompleted)
// 'task' é o objeto com os dados (nome, data, etc.)
// 'id' é a chave única da tarefa (ex: 'ID1')
defineProps(['task', 'id'])

// Inicializa a store para podermos usá-la no template (@click) e nas funções (deleteTask)
const tasksStore = useStoreTasks()
// Inicializa o $q para podermos chamar o $q.dialog
const $q = useQuasar()

// Cria uma variável reativa 'showEditTask', inicializada a 'false'.
// O 'q-dialog' no template vai usar isto (v-model) para saber se deve estar aberto ou fechado.
const showEditTask = ref(false)

// Carregamento "preguiçoso" (lazy-load) do componente EditTask.
// O código do EditTask.vue só será descarregado quando o utilizador
// clicar no botão de editar pela primeira vez. Melhora a performance inicial.
const EditTask = defineAsyncComponent(() => import('components/Tasks/Models/EditTask.vue'))

// Função chamada pelo botão de apagar (@click.stop="promptToDelete(id)")
function promptToDelete(id) {
  // Usa o plugin de Diálogo do Quasar
  $q.dialog({
    title: 'Confirmar', // Título do pop-up
    message: 'Tens a certeza que queres apagar?', // Mensagem
    ok: {
      push: true, // Estilo do botão
    },
    cancel: {
      color: 'negative', // Cor do botão "cancelar"
    },
    persistent: true, // Impede que o diálogo feche ao clicar fora
  }).onOk(() => {
    // 'onOk' corre SÓ se o utilizador clicar "OK"
    // Chama a ação 'deleteTask' da store, passando o ID da tarefa a apagar.
    tasksStore.deleteTask(id)
  })
}
</script>

<style>
/* Podes manter isto no App.vue ou movê-lo para aqui */
.text-strikethrough {
  text-decoration: line-through;
}
</style>
