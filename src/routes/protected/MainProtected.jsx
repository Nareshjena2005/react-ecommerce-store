import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import LoadingScreen from '../../features/auth/ui/components/LoadingScreen';

const MainProtected = () => {
  let {user,isLoading}=useSelector((store)=>store.auth);
  if(isLoading) return <LoadingScreen/>
  if(!user){
    return <Navigate to={'/'}/>
  }
  return <Outlet/> 
}

export default MainProtected
