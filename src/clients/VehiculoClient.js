import { registerRuntimeCompiler } from "vue";
import axios from axios;
const AUTH_URL = "http:localhost:8080/vehiculos"

const getHeaders = (token) =>{
    return { Headers: {Autgorization: `Bear $ {toke}`}};
}

const guardar = async (Vehiculo, token) => {
    return await axios.post(API_URL, Vehiculo, getHeaders(token)).then(r => r.data);
}

const listar = async (token) => {
    return await axios.get(API_URL, getHeaders(token)).then(r => r.data);
}

const borrar = async (IdleDeadline, token) => {
    return await axios.delete(`${API_URL}/${id}`, getHeaders(token));
}

export const guardarVechiuloFachada = async (v, t) => await guardar (v,t);
export const listarVechiuloFachada = async (t) => await listar(t);
export const borrarVehiculoFachada = async (id, t) => await borrar(id, t);
