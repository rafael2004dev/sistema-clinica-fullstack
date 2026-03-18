<template>
  <div class="container">
    <div class="header">
      <h2>Painel do Paciente</h2>
      <button @click="logout" class="btn-sair">Sair</button>
    </div>

    <div class="card">
      <h3>Novo Agendamento</h3>
      <form @submit.prevent="agendar" class="form-agendar">
        <div class="input-group">
          <label>Data e Hora</label>
          <input v-model="novo.data" type="datetime-local" required />
        </div>
        
        <div class="input-group">
          <label>Especialidade</label>
          <input v-model="novo.especialidade" type="text" placeholder="Ex: Dentista" required />
        </div>

        <div class="input-group">
          <label>CEP (Apenas números)</label>
          <input v-model="novo.cep" type="text" placeholder="01310100" maxlength="8" required />
        </div>

        <button type="submit" :disabled="carregando" class="btn-confirmar">
          {{ carregando ? 'Agendando...' : 'Confirmar Agendamento' }}
        </button>
      </form>
      <p v-if="mensagem" :class="statusErro ? 'erro' : 'sucesso'">{{ mensagem }}</p>
    </div>

    <div class="card">
      <h3>Minhas Consultas</h3>
      <div v-if="agendamentos.length === 0" class="vazio">Nenhuma consulta marcada.</div>
      <table v-else>
        <thead>
          <tr>
            <th>Data</th>
            <th>Especialidade</th>
            <th>Endereço</th>
            <th>Clima</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in agendamentos" :key="item._id">
            <td>{{ new Date(item.data).toLocaleString() }}</td>
            <td>{{ item.especialidade }}</td>
            <td>{{ item.endereco }}</td>
            <td><small>{{ item.previsaoTempo }}</small></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const agendamentos = ref([]);
const mensagem = ref('');
const statusErro = ref(false);
const carregando = ref(false);

const novo = ref({
  data: '',
  especialidade: '',
  cep: ''
});

// BUSCAR LISTA DE CONSULTAS
const carregarConsultas = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('http://localhost:3000/api/appointments', {
      headers: { 'x-auth-token': token }
    });
    agendamentos.value = response.data;
  } catch (error) {
    console.error("Erro ao carregar lista", error);
  }
};

// CRIAR NOVO AGENDAMENTO
const agendar = async () => {
  carregando.value = true;
  mensagem.value = '';
  try {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:3000/api/appointments', novo.value, {
      headers: { 'x-auth-token': token }
    });
    
    mensagem.value = "Agendado com sucesso! 🎉";
    statusErro.ref = false;
    
    // Limpa o formulário e atualiza a lista
    novo.value = { data: '', especialidade: '', cep: '' };
    carregarConsultas();
  } catch (error) {
    statusErro.value = true;
    mensagem.value = "Erro ao agendar. Verifique o CEP.";
  } finally {
    carregando.value = false;
  }
};

const logout = () => {
  localStorage.removeItem('token');
  window.location.reload();
};

onMounted(carregarConsultas);
</script>

<style scoped>
.container { max-width: 900px; margin: 0 auto; padding: 20px; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.card { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 20px; }
.form-agendar { display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: 15px; align-items: end; }
.input-group { display: flex; flex-direction: column; text-align: left; }
label { font-size: 12px; font-weight: bold; margin-bottom: 5px; color: #666; }
input { padding: 10px; border: 1px solid #ddd; border-radius: 6px; }
.btn-confirmar { background: #42b983; color: white; border: none; padding: 12px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; }
.btn-sair { background: #ff4d4d; color: white; border: none; padding: 8px 15px; border-radius: 6px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; margin-top: 15px; }
th, td { text-align: left; padding: 12px; border-bottom: 1px solid #eee; }
th { color: #888; font-size: 14px; }
.sucesso { color: #2ecc71; margin-top: 10px; font-weight: bold; }
.erro { color: #e74c3c; margin-top: 10px; font-weight: bold; }
.vazio { padding: 20px; color: #999; text-align: center; }

@media (max-width: 768px) {
  .form-agendar { grid-template-columns: 1fr; }
}
</style>