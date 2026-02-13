<template>
<div class="box">
    <h3>GuardarVehiculo</h3>
    <div class="field">
        <label>Token: </label>
        <input v-model="token" placeholder="AQUI EL TOKEN"/>
    </div>

    <div class="field"><label>Marca: </label><input v-model="vehiculo.marca" /></div>
    <div class="field"><label>Modelo: </label><input v-model="vehiculo.modelo" /></div>
    <div class="field"><label>Chasis: </label><input v-model="vehiculo.chasis"></div>

    <div class="field">
        <label>Fecha matricula: </label>
        <input v-model="vehiculo.fechaMatricula", type="date">
    </div>

    <div class ="field">
        <label>Fecha de fabricacion: </label>
        <input v-model="vehiculo.fechaFabricacion" type="date">
    </div>

    <button @click="guardar" class="btn-guardar">Guardar</button>

</div>

</template>

<script>
import { guardarVechiuloFachada } from '@/clients/VehiculoClient';
import VehiculoViews from '@/views/VehiculoViews.vue';

export default{
    data(){
        return{
            token: '',
            vehiculo: {
                marca:'',
                modelo: '',
                chasis:'',
                fechaMatricula:'',
                fechaFabricacion: ''
            }
        };
    },
    methods: {
        async guardar(){
            if(!this.token) return alert ("Ingresa el Token");

            try{
                await guardarVechiuloFachada(this.vehiculo, this.token);
                alert ("Vehiculo guardado");
                this.$emit('actualizar', this.token);
                this.limpiar();
            }catch (e){
                
            }
        }
    }
}
</script>