import axios from "axios";
import { API_DASHBORD, API_USER_ADMIN_ORDER, APIURL, APIURL_user } from "../Enviroment";

// Helper function to get auth headers
const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken') ?  localStorage.getItem('adminToken') : localStorage.getItem('userToken')
    return token ? { Authorization: `Bearer ${token}` } : {}
}
 // both
export const allProduct = async () => {
    const response = await axios.get(`${APIURL}`, {
        headers: getAuthHeaders()
    })
    return response
}
 // both

export const getProductById = async (id: string) => {
    const response = await axios.get(`${APIURL}/${id}`, {
        headers: getAuthHeaders()
    })
    return response
}
    // Admin
export const DeleteIdByProduct = async(id: string) => {
    const response = await axios.delete(`${APIURL}/${id}`, {
        headers: getAuthHeaders()
    })
    return response
}
    // Admin
export const UpdateIdByProduct = async(id: string, data: any) => {
    const response = await axios.put(`${APIURL}/${id}`, data, {
        headers: getAuthHeaders()
    })
    return response
}
    // Admin
export const AddProduct = async(data: any) => {
    const response = await axios.post(`${APIURL}`, data, {
        headers: getAuthHeaders()
    })
    return response
}
    // Admin
export const inStockupdate = async(id: string, data: any) => {
    const response = await axios.put(`${APIURL}/stock/${id}`, data, {
        headers: getAuthHeaders()
    })
    return response
}

// Admin
export const getallusers = async() => {
    const response = await axios.get(`${APIURL_user}/getalluser`, {
        headers: getAuthHeaders()
    })
    return response
}

    // Admin
export const userstatus = async(id: string, data: any) => {
    const response = await axios.put(`${APIURL_user}/Status/${id}`, data, {
        headers: getAuthHeaders()
    })
    return response
}

// user
export const getuserprofile = async(id: string,) => {
    const response = await axios.get(`${APIURL_user}/profile/${id}`, {
        headers: getAuthHeaders()
    })
    return response
}

// user - update profile
export const updateuserprofile = async(id: string, data: any) => {
    const response = await axios.put(`${APIURL_user}/profile/${id}`, data, {
        headers: getAuthHeaders()
    })
    return response
}

export const dashbord = async()=> {
    const response = await axios.get(`${API_DASHBORD}stats`, {
        headers: getAuthHeaders()
    })
    return response
} 

// admin
export const userOrder = async() => {
    const response = await axios.get(API_USER_ADMIN_ORDER, {
        headers: getAuthHeaders()
    })
    return response

}
 
// admin 
export const updateOrderStatus = async (orderId: string, status: string) => {
    const response = await axios.put(`${API_USER_ADMIN_ORDER}/${orderId}/status`, { status }, {
        headers: getAuthHeaders()
    });
    return response;
}
// USER plasce order
export const CreateOrderUser = async (data: any) => {
    const response = await axios.post(`${APIURL_user}/orders`, data, {
        headers: getAuthHeaders()
    })
    return response
}