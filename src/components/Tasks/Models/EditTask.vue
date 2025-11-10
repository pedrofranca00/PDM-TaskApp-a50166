<template>
  <!-- O cartão do Quasar que envolve todo o modal -->
  <q-card :dark="$q.dark.isActive">
    <modal-header>Edit Task</modal-header>
    <!--Ele "ouve" o evento de submissão (quando o botão "Save" é clicado, porque é type="submit") e chama a tua função submitForm no script. O .prevent impede que a página recarregue. -->
    <form @submit.prevent="submitForm">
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
import { reactive, ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'

// --- Import da Store ---
import { useStoreTasks } from 'src/store/store-tasks'

// --- Imports dos Componentes Partilhados ---
// (Estes ficheiros têm de existir nestes caminhos)
import ModalHeader from 'src/components/Tasks/Models/Shared/ModelHeader.vue'
import ModalButtons from 'src/components/Tasks/Models/Shared/ModelButtons.vue'
import ModalTaskName from 'src/components/Tasks/Models/Shared/ModelTaskName.vue'
import ModalDueDate from 'src/components/Tasks/Models/Shared/ModelDueDate.vue'
import ModalDueTime from 'src/components/Tasks/Models/Shared/ModelDueTime.vue'

// --- Lógica (Tradução 1-para-1 do vídeo) ---

// 1. Receber as Props (task e id)
const props = defineProps(['task', 'id'])

// 2. Definir o Emit (para fechar)
const emit = defineEmits(['close'])

const $q = useQuasar()

// 3. Store
const tasksStore = useStoreTasks()

// 4. Refs
const modalTaskNameRef = ref(null)

// 5. Data )
// Começa vazio
const taskToSubmit = reactive({})

// 6. Mounted
// Preenche o formulário quando o modal abre
onMounted(() => {
  // Copia a 'prop' da tarefa para o 'taskToSubmit' local
  Object.assign(taskToSubmit, props.task)
})

// 7. Methods
function clearDueDate() {
  taskToSubmit.dueDate = ''
  taskToSubmit.dueTime = ''
}

function submitForm() {
  // Assume que o  ModalTaskName.vue expõe 'nameInputRef'
  const nameInput = modalTaskNameRef.value?.nameInputRef
  if (nameInput) {
    nameInput.validate()
    if (!nameInput.hasError) {
      submitTask()
    }
  }
}

function submitTask() {
  tasksStore.updateTask({
    id: props.id,
    updates: taskToSubmit,
  })
  emit('close')
}
</script>

<style>
/* Adiciona o espaçamento  */
.q-mb-sm {
  margin-bottom: 16px;
}
</style>
