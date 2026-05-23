import { API_Instance } from "../../../utils/API_INSTANCE.JS"

export const fetchDatasets= async(filters = {})=>{
    const res =await API_Instance.get('/datasets', { params: filters });
    return res.data;
}

export const fetchDatasetbyId = async(id)=>{
    const res =await API_Instance.get(`/dataset/${id}`);
    return res.data;
}

export const createDataset = async(data)=>{
    const res =await API_Instance.post('/datasets', data);
    return res.data;
}

export const fetchSectors= async()=>{
    const res = await API_Instance.get('/sectors');
    return res.data;
}

export const fetchDepartments= async()=>{
    const res = await API_Instance.get('/departments');
    return res.data;
}