import { api } from "../config/axiosInstance";


export const loginUserApi = async (credentials) =>{
  try {
    const res  = await api.post('/auth/login',credentials);
    console.log("loginUser api",res);
    localStorage.setItem('accessToken',res.data.
accessToken
)
   return res.data
  } catch (error) {
    console.log("error",error);
  }
}

// hydration
export const hydration = async ()=>{
  const token = localStorage.getItem('accessToken');
   try {
    const res = await api.get('auth/me',{
      headers: {
    Authorization: `Bearer ${token}`
  }
    })
    console.log("hydration api",res);
   return res.data;
   } catch (error) {
    console.log('error',error)
   }
}