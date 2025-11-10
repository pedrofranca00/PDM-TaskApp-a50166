<template>
  <!--Diz ao cartão para "ficar escuro" automaticamente se o Modo Escuro do Quasar estiver ativo. -->
  <q-card :dark="$q.dark.isActive">
    <modal-header>Add Task</modal-header>

    <!--Ele "ouve" o evento de submissão (quando o botão "Save" é clicado, porque é type="submit") e chama a tua função submitForm no script. O .prevent impede que a página recarregue. -->
    <form @submit.prevent="submitForm">
      <!-- Seção do cartão onde estão os campos do formulário -->
      <q-card-section>
        <!-- Componente partilhado para o campo do nome da tarefa. Usa 'ref' para poderes aceder ao seu conteúdo no script. -->
        <modal-task-name v-model:name="taskToSubmit.name" ref="modalTaskNameRef" />
        <!-- Componente partilhado para o campo da data de vencimento -->
        <modal-due-date v-model:dueDate="taskToSubmit.dueDate" @clear="clearDueDate" />
        <!-- Componente partilhado para o campo da hora de vencimento. Só é mostrado se houver uma data de vencimento definida -->
        <modal-due-time v-if="taskToSubmit.dueDate" v-model:dueTime="taskToSubmit.dueTime" />
      </q-card-section>

      <modal-buttons />
    </form>
  </q-card>
</template>

<script setup>
// --- Imports do Vue ---
// 'reactive' é usado para criar um objeto reativo (para o nosso formulário).
import { reactive, ref } from 'vue'
// 'useQuasar' é um "hook" que nos dá acesso a variáveis globais do Quasar, como '$q'.
import { useQuasar } from 'quasar'

// --- Import da Store ---
// Importa a nossa store Pinia para podermos adicionar tarefas.
import { useStoreTasks } from 'src/store/store-tasks'

// --- Imports dos Componentes Partilhados ---
// (Estes são os teus caminhos de import)
import ModalHeader from 'src/components/Tasks/Models/Shared/ModelHeader.vue'
import ModalButtons from 'src/components/Tasks/Models/Shared/ModelButtons.vue'
import ModalTaskName from 'src/components/Tasks/Models/Shared/ModelTaskName.vue'
import ModalDueDate from 'src/components/Tasks/Models/Shared/ModelDueDate.vue'
import ModalDueTime from 'src/components/Tasks/Models/Shared/ModelDueTime.vue'

// 1. Definir o Emit (para fechar)
// 'defineEmits' declara os eventos que este componente pode disparar.
// O 'PageTodo.vue' vai "ouvir" o evento 'close'.
const emit = defineEmits(['close'])

// 2.// Inicializa a store (o 'useStoreTasks') para termos acesso às suas 'actions'.
const tasksStore = useStoreTasks()

// 3. // Cria uma 'ref' (referência). Esta 'ref' vai ser ligada ao componente
// <modal-task-name> no template que tenha 'ref="modalTaskNameRef"'.
const modalTaskNameRef = ref(null)

// Inicializa o '$q' para podermos usá-lo no template (ex: $q.dark.isActive).
const $q = useQuasar()

// 4.'reactive' cria um objeto reativo (o 'state' local do componente).
// Este objeto vai guardar os dados do formulário à medida que o utilizador escreve.
const taskToSubmit = reactive({
  name: '',
  dueDate: '',
  dueTime: '',
  completed: false,
})

// 5.// Função chamada pelo evento '@clear' do componente ModalDueDate.
function clearDueDate() {
  taskToSubmit.dueDate = ''
  taskToSubmit.dueTime = ''
}

// Função chamada pelo '@submit.prevent' do <form>.
function submitForm() {
  // Acede ao componente <modal-task-name> através da 'ref' (.value)
  // e depois acede à 'ref' (nameInputRef) que esse componente *expôs*.
  const nameInput = modalTaskNameRef.value?.nameInputRef
  if (nameInput) {
    nameInput.validate()
    if (!nameInput.hasError) {
      submitTask()
    }
  }
}

// Função que efetivamente guarda a tarefa.
function submitTask() {
  tasksStore.addTask(taskToSubmit)
  emit('close')
}
</script>

<style>
/* O estilo agora está nos ficheiros partilhados */
</style>
