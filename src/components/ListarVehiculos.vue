<template>
    <div class="box">
        <h3>ListarVehiculos</h3>
        <table border = "1" width="100%">
            <thead>
                <tr>
                    <th>Marca</th>
                    <th>Modelo</th>
                    <th>Chasis</th>
                    <th>Accion</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="v in lista ":key="v.id"></tr>
                <td>{{ v.marca }}</td>
                <td>{{ v.modelo }}</td>
                <td>{{ v.chasis }}</td>
                <td style="text-align: center;">
                    <button @click="borrar(v.id)">Borrar</button>
                </td>
            </tbody>
        </table>
    </div>
</template>

<script>
import { listarVechiuloFachada, borrarVehiculoFachada } from '@/clients/VehiculoClient';
import { v } from 'vue-router/dist/router-CWoNjPRp.mjs';

export default{
    data(){
        return{
            lista: [], tokenActual: ''
        };
    },
    methods:{
        async cargar(token){
            try{
                this.lista = await listarVechiuloFachada(token);
            }catch(e){
                console.log(e);
            }
        },
        async borrar (id) {
            try{
                await borrarVehiculoFachada(id, this.tokenActual);
                alert("Vehiculo ingresado");
                this.cargar(this.tokenActual);
            }catch(e){
                console.log(e);
            }
        }
    }
}
</script>

<style scoped>
.marco{
    border: 1px solid blue;
    padding: 15px;
}
th, td{
    padding: 8px;
    text-align: left;
}
</style>