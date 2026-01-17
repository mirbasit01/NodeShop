import { Order, User } from "../interfaces/type";
 import { getuserOrder, getuserprofile, updateuserprofile } from "../utils/services/services";

export const useUsers = () => {

        // Admin
    const importUserProfile = async (id: string): Promise<User | null> => {
        try {
            const response = await getuserprofile(id)
            console.log(response.data, 'Get User Profile')
            return response.data.user;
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

    // user order 
    const importgetUserOrder = async (): Promise<Order[] | null> => {
        try {
            const response = await getuserOrder()
            console.log(response.data, 'User Orders')
            return response.data.orders;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

   

    return {
        importUserProfile,
        updateUserProfile,
        importgetUserOrder
    };
};



