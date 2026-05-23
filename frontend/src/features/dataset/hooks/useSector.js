import {  useEffect, useState } from "react";
import { fetchSectors } from "../service/dataset.service";

export const useSector =()=>{
    const [sectors, setSectors] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() =>{
        let isMounted = true;
        const loadData = async () => {
           try {
             setLoading(true);
     
             const res = await fetchSectors();
     
             if (isMounted) {
               const sectorOptions = (res?.data ?? []).map(sector => ({
                 label: sector,
                 value: sector
               }));
               setSectors(sectorOptions);
             }
           } catch (error) {
             console.error("Failed to fetch sectors:", error);
           } finally {
             if (isMounted) {
               setLoading(false);
             }
           }
         };
     
         loadData();
     
         return () => {
           isMounted = false;
         };

    },[])

return { sectors, loading }
}