import { useEffect, useState } from "react";
import { fetchDepartments } from "../service/dataset.service";

export const useDepartment=()=>{
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(()=>{
        let isMounted = true;
        const loadData = async ()=>{
            try {
                setLoading(true);

                const res = await fetchDepartments();

                if(isMounted){
                    const deptOptions = (res?.data ?? []).map(dept => ({
                      label: dept,
                      value: dept
                    }));
                    setDepartments(deptOptions);
                }
            } catch (error){
                console.error("Failed to fetch departments:", error);
            }finally{
                setLoading(false)
            }
            
        };
        loadData();

        return()=>{
            isMounted = false;
        }

    },[])
    return{
            departments: departments,
            loading: loading
    }
}
