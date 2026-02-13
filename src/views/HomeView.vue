<template>
  <div class="home">
    <img alt="Vue logo" src="../assets/logo.png">
    <HelloWorld msg="Welcome to Your Vue.js App"/>
  </div>
</template>

<script>
// @ is an alias to /src
import ConsultarToken from '@/components/ConsultarToken.vue';
import GuardarVehiculo from '@/components/GuardarVehiculo.vue';
import HelloWorld from '@/components/HelloWorld.vue'
import ListarVehiculos from '@/components/ListarVehiculos.vue';
import Vehiculo from '@/components/Vehiculo.vue';

export default {
  name: 'HomeView',
  components: {
    HelloWorld, 
    ConsultarToken, 
    GuardarVehiculo, 
    ListarVehiculos, 
    Vehiculo
  }
}
</script>
