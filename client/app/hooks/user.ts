import { Order, User } from "../interfaces/type";
 import {CreateOrderUser, getuserprofile, updateuserprofile } from "../utils/services/services";

export const useUsers = () => {

        // Admin
    const importUserProfile = async (id: string): Promise<User | null> => {
        try {
            const response = await getuserprofile(id)
            console.log(response.data, 'Get User Profile')
            return response.data
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    const updateUserProfile = async (id: string, data: any): Promise<User | null> => {
        try {
            const response = await updateuserprofile(id, data)
            console.log(response.data, 'Update User Profile')
            return response.data.user;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    const CreateUserOrderPlace = async(data: any)=> {
        try {
            const response = await CreateOrderUser(data)
            return response
        } catch (error) {
            console.log(error)
            return error
        }
    }

  

   

    return {
        importUserProfile,
        updateUserProfile,
        CreateUserOrderPlace
    };
};



