<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Login from './components/Login.vue'
import MeusAgendamentos from './components/MeusAgendamentos.vue'

const logado = ref(false)

// Função para checar o token e atualizar o estado
const checarStatusLogin = () => {
  logado.value = !!localStorage.getItem('token')
}

onMounted(() => {
  checarStatusLogin()
  
  // Escuta mudanças no localStorage (útil se o login mudar)
  window.addEventListener('storage', checarStatusLogin)
})

// Limpa o evento quando o componente é destruído
onUnmounted(() => {
  window.removeEventListener('storage', checarStatusLogin)
})
</script>

<template>
  <div class="app-container">
    <div v-if="!logado">
      <Login />
    </div>
    <div v-else>
      <MeusAgendamentos />
    </div>
  </div>
</template>

<style>
/* Um estilo global simples para centralizar tudo */
.app-container {
  font-family: sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f9f9f9;
}
</style>