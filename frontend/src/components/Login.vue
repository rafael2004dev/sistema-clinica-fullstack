<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Entrar na Clínica</h2>
      <form @submit.prevent="fazerLogin">
        <div class="input-group">
          <label>E-mail</label>
          <input 
            v-model="email" 
            type="email" 
            placeholder="rafael@teste.com" 
            required 
          />
        </div>
        
        <div class="input-group">
          <label>Senha</label>
          <input 
            v-model="senha" 
            type="password" 
            placeholder="Sua senha" 
            required 
          />
        </div>

        <button type="submit" class="btn-login">Entrar</button>
      </form>
      
      <p v-if="mensagem" class="error-msg">{{ mensagem }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const email = ref('');
const senha = ref('');
const mensagem = ref('');

const fazerLogin = async () => {
  try {
    // Tenta conectar com o seu servidor Node na porta 3000
    const response = await axios.post('http://localhost:3000/api/auth/login', {
      email: email.value,
      senha: senha.value
    });

    // Se deu certo, guarda o token no "bolso" do navegador
    localStorage.setItem('token', response.data.token);
    
    // Força o Refresh para o App.vue trocar a tela na hora
    window.location.reload();

  } catch (error) {
    // Se o servidor responder erro (senha errada) ou não responder (servidor off)
    if (!error.response) {
      mensagem.value = "Servidor desligado! Rode 'node server.js' no terminal do backend.";
    } else {
      mensagem.value = "E-mail ou senha incorretos.";
    }
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background-color: #f0f2f5;
  position: fixed;
  top: 0;
  left: 0;
}

.login-box {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.input-group {
  text-align: left;
  margin-bottom: 20px;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 8px;
  color: #333;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
}

.btn-login {
  width: 100%;
  padding: 14px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  font-size: 18px;
}

.btn-login:hover {
  background-color: #3aa876;
}

.error-msg {
  color: #e74c3c;
  margin-top: 20px;
  font-weight: bold;
}
</style>