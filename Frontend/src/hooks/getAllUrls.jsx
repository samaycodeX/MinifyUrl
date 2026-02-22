import { setUrls } from '@/redux/urlSlice'
import { URL_API_END_POINT } from '@/utils/constant'  
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllUrls = () => {
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchUrls = async () => {
            try {
                const res = await axios.get(`${URL_API_END_POINT}/getUrls`,{withCredentials:true});
                if(res.data.success){
                    dispatch(setUrls(res.data.urls));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchUrls();
    },[])
}

export default useGetAllUrls