import { User } from "../interfaces/type";
 import { getuserprofile, updateuserprofile } from "../utils/services/services";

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

   

    return {
        importUserProfile,
        updateUserProfile
    };
};



