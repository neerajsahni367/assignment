import { useEffect, useState } from "react";
import { fetchDatasetbyId } from "../service/dataset.service";

export const useGetDatasetUserById = (id) => {
    const [datasetUser, setDatasetUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() =>{
        let isMounted =true;

        const loadData = async()=>{
            try {
             setLoading(true);
     
             if(!id){
                setDatasetUser(null);
                setLoading(false);
                return;
             }
        const res = await fetchDatasetbyId(id);
          if (isMounted) {
            setDatasetUser(res.data);
            setLoading(false);

        }
        } catch (error) {
             console.error("Failed to fetch dataset:", error);
           } finally {
             if (isMounted) {
               setLoading(false);
             }
            }
    }
       loadData()
        return()=>{
            isMounted = false;
        }

    },[])

    return{
        datasetUser, loading
    }
}