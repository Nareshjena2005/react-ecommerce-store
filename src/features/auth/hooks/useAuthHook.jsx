import { useNavigate } from "react-router-dom";
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { loginUserAction } from "../state/authAction";

export const useAuth = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const loginData = async ( data) =>{
    dispatch( loginUserAction(data));
    // toast.success('🎉 Login Successful! Welcome back 👋');
  }
    const registerData = async ( data) =>{
   console.log(data)
  }
  return {
    register,
    handleSubmit,
    formState: { errors },
    navigate,
    loginData,
    registerData
  };
};
