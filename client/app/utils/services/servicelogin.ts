import axios from "axios";
import { APIURL_Login } from "../Enviroment";

export const LoginAdmin = async (email: string, password: string) => {
    const response = await axios.post(`${APIURL_Login}admin/loginadmin`, {
        email,
        password
    })
    return response
}

export const LoginUser = async (email: string, password: string) => {
    const response = await axios.post(`${APIURL_Login}user/login`, {
        email,
        password
    })
    return response
}

export const RegisterUser = async (name:string,  email: string, password: string) => {
    const response = await axios.post(`${APIURL_Login}user/register`, {
        name,
        email,
        password
    })
    return response
}

