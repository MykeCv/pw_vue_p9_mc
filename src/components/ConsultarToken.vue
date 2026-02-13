<template>
<div>
    <h2>Consultar Token</h2>
    <div class ="field"><label>Usuario:</label></div>
    <div class ="field"><label>Password:</label></div>

    <div class="field">
        <label>Rol:</label>
        <select v-model="form.rol">
            <option value="admin"></option>
            <option value="user"></option>
        </select>
    </div>

    <button @click='obtener'>Obtener</button>

    <div v-if="token" class="field"> 
        <label>Token:</label>
        <textarea v-model="token" readonly></textarea>
    </div>
</div>
</template>

<script>
import { generarTokenFachada } from '@/clients/AuthClient';
import { any } from 'core-js/fn/promise';

export default {
    data(){
        return {
            form: {usuario: '', password: '', rol: ''},
            token:''
        };
    },
    methods:{
        async obtener(){
            this.token = await generarTokenFachada(this.form.usuario, this.form.password, this.form.rol);
        }
    }
};
</script>

<style scoped>
.box{
    border: 1px solid blue;
    padding: 15px;
    margin: 10px, auto;
    max-width: 400px;
}

.field{
    margin-bottom: 10px;
}
label{
    display: block;
    font-weight: bold;
}
input, select, textarea{
    width: 100%;
}
</style>