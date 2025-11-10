// Importa a função 'createPinia' da biblioteca Pinia. É o construtor principal da store.
import { createPinia } from 'pinia'
// Importa a função 'boot' do Quasar. Permite executar código antes da app Vue ser montada.
import { boot } from 'quasar/wrappers'

// Importa o plugin de persistência que instalámos via npm.
// Este plugin vai guardar o state do Pinia no Local Storage.
import piniaPluginPersistedState from 'pinia-plugin-persistedstate'

// Exporta a função de boot, que o Quasar irá chamar automaticamente.
// A função recebe o objeto 'app' (a instância principal do Vue) como parâmetro.
export default boot(({ app }) => {
  // Cria a instância principal do Pinia (o "cérebro" que vai gerir todas as stores).
  const pinia = createPinia()

  // Diz ao Pinia para usar o plugin de persistência.
  // A partir deste momento, qualquer store com 'persist: true' será guardada.
  pinia.use(piniaPluginPersistedState)

  // Injeta a instância do Pinia na aplicação Vue.
  // Isto permite que todos os componentes acedam às stores (ex: com 'useStoreTasks()').
  app.use(pinia)
})
