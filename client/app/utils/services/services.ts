import axios from "axios";
import { APIURL, APIURL_user } from "../Enviroment";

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

// get user order user by id 

export const getuserOrder = async() => {
    const response = await axios.get(`${APIURL_user}/orders`, {
        headers: getAuthHeaders()
    })
    return response
}