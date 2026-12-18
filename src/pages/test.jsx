import { useState, useEffect } from "react";

function useFetch(url){
    const[loading,setLoading] = useState(false);
    const[data, setData] = useState(null);
    const[error, setError] = useState(error);
useEffect(() => {
    async function fetchData(url) {
        try{

            setLoading(true);
            setError(null);
            const response = await fetch(url);
            if(!response.ok){
                throw new Error("Something went wrong");
            }
            const result = response.json();
            setData(result);
        }
        catch (err) {
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }
    fetchData();

},[url]);

return {loading, data,error};
}

export {useFetch}