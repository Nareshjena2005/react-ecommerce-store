import React from 'react'
import { useSelector } from 'react-redux';
import { Outlet,Navigate } from 'react-router-dom'
import LoadingScreen from '../../features/auth/ui/components/LoadingScreen';

const PbulicProtected = () => {
  let {user,isLoading}=useSelector((store)=>store.auth);
   if(isLoading) return <LoadingScreen/>
  if(user){
    return <Navigate to={'/main'}/>
  }
  return <Outlet/>
}

export default PbulicProtected
