import { LoginResponse } from "../interfaces/type";
import { LoginAdmin, LoginUser, RegisterUser } from "../utils/services/servicelogin";

export const useLogin = () => {

        // Admin
    const importloginAdmin = async (email: string, password: string): Promise<LoginResponse | null> => {
        try {
            const response = await LoginAdmin(email, password)
            console.log(response.data, 'admin login response')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

     const importloginUser = async (email: string, password: string): Promise<LoginResponse | null> => {
        try {
            const response = await LoginUser(email, password)
            console.log(response.data, 'admin login response')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    const importRegisterUser = async (name: string, email: string, password: string): Promise<LoginResponse | null> => {
        try {
            const response = await RegisterUser(name ,email, password)
            console.log(response.data, 'admin Register response')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    return {
        importloginAdmin,
        importloginUser,
        importRegisterUser
    };
};



