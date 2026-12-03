import React, { useEffect } from 'react'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from '../app/Layout/AuthLayout';
import PbulicProtected from './protected/PbulicProtected';
import LoginPage from '../features/auth/ui/pages/LoginPage';
import RegisterPage from '../features/auth/ui/pages/RegisterPage';
import MainProtected from './protected/MainProtected';
import HomePage from '../shared/ui/pages/HomePage';
import ProductPage from '../features/product/ui/pages/ProductPage';
import MainLayout from '../app/Layout/MainLayout';
import OrderPage from '../features/order/ui/pages/OrderPage'; 
import CartPage from '../features/cart/ui/pages/CartPage'; 
import { useDispatch } from 'react-redux';

import { hydrationUserAction } from '../features/auth/state/authaction';
import About from '../shared/ui/pages/About';
const AppRoutes = () => {
  const dispatch =  useDispatch();
  useEffect(()=>{
    (
       ()=>{
        try {
          dispatch(hydrationUserAction());
        } catch (error) {
          console.log("error",error)
        }
      }
    )()
  },[])
  let routes = createBrowserRouter(
    [
      // Authtication
      {
        path:"/",
        element:<PbulicProtected/>,
        children:[
          {
            path:"",
            element:<AuthLayout/>,
            children:[
              {
                path:"",
                element:<LoginPage/>
              },
              {
                path:"register",
                element:<RegisterPage/>
              },
            ]
          }
        ]
      },
      //  mainPage
      {
        path:"/main",
        element:<MainProtected/>,
        children:[
           {
            path:"",
            element:<MainLayout/>,
           children:[
            {
              path:"",
              element:<HomePage/>
            },
            {
              path:"product",
              element:<ProductPage/>
            },
             {
              path:"about",
              element:<About/>
            },
            {
              path:"cart",
              element:<CartPage/>
            },
            {
                 path:"order",
                 element:<OrderPage/>
            },
           ]
           }
        ]
      },
    ]
  )
  return <RouterProvider router={routes} />
}

export default AppRoutes
