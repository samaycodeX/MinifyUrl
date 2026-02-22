import { setSingleUrl } from '@/redux/urlSlice'
import { URL_API_END_POINT} from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetUrlById = (urlId) => { 
    const dispatch = useDispatch();
    useEffect(()=>{
        const fetchSingleUrl = async () => {
            try {
                const res = await axios.get(`${URL_API_END_POINT}/get/${urlId}`,{withCredentials:true});
                console.log(res.data.url);
                if(res.data.success){
                    dispatch(setSingleUrl(res.data.url));
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchSingleUrl();
    },[urlId, dispatch])
}

export default useGetUrlById