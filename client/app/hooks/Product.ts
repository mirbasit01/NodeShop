import { AddProduct, allProduct, dashbord, DeleteIdByProduct, getallusers, getProductById, inStockupdate, UpdateIdByProduct, updateOrderStatus, userOrder, userstatus } from "../utils/services/services";
import { Products } from "../interfaces/type";

export const useProduct = () => {

    const importallproduct = async (): Promise<Products[]> => {
        try {
            const response = await allProduct()
            console.log(response.data, 'all')
            // Handle new API response structure
            return response.data.products || response.data;
        } catch (error) {
            console.log(error)
            return [];
        }
    }

    const importproductbyid = async (id: string): Promise<Products | null> => {
        try {
            const response = await getProductById(id)
            console.log(response.data, 'byid')
            // Handle new API response structure
            return response.data.product || response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }
    // Admin
    const importDeleteById = async (id: string): Promise<Products | null> => {
        try {
            const response = await DeleteIdByProduct(id)
            console.log(response.data, 'byid')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }
    // Admin

    const importUpdateById = async (id: string, data: any): Promise<Products | null> => {
        try {
            const response = await UpdateIdByProduct(id, data)
            console.log(response.data, 'byid')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }
    // Admin

    const importAddProduct = async (data: any): Promise<Products | null> => {
        try {
            const response = await AddProduct(data)
            console.log(response.data, 'byid')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }
    // Admin

    const importUpdateinStock = async (id: string, data: any): Promise<Products | null> => {
        try {
            const response = await inStockupdate(id, data)
            console.log(response.data, 'byid')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }
    // Admin
    const importGetAllUser = async () => {
        try {
            const response = await getallusers()
            console.log(response.data, 'alluser')
            return response;
            
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    // admin 
    
    const importuserstatuschange = async (id: string, data: any): Promise<Products | null> => {
        try {
            const response = await userstatus(id, data)
            console.log(response.data, 'byid')
            return response.data;
        } catch (error) {
            console.log(error)
            return null;
        }
    }

    // admin 
    const importdashbord = async () => {
        try {
            const response = await dashbord()
        return response.data;
        } catch (error) {
            console.log(error)
            return null;
            
        }
    }


     /// admin 
     const importuseradminorder = async () => {
        try {
            const res = await userOrder()
            return res.data;
        } catch (error) {
            console.log(error)
            
        }
     }

     const importupdateOrderStatus = async (orderId: string, status: string) => {
        try {
            const response = await updateOrderStatus(orderId, status);
            return response.data;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    return {
        importallproduct,
        importproductbyid,
        importDeleteById,
        importUpdateById,
        importAddProduct,
        importUpdateinStock,
        importGetAllUser,
        importuserstatuschange,
        importdashbord,
        importuseradminorder,
        importupdateOrderStatus


    };
};
