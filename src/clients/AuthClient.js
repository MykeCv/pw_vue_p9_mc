import axios from axios;
 const AUTH_URL = "http://localhost:8082/auth/login"

 const generarToken = async (usuario, password, rol) => {
    const body = {
        username: "admin",
        password: "root",
        rol: "admin"
    };
    const reponse = await axios.post(AUTH_URL, body).then(r => r.data);
    return reponse.token;
 }

 export const generarTokenFachada = async (u, p, r) => await generarToken(u,p,r);