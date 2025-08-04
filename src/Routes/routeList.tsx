import type { RouteObject } from "react-router-dom";
import App from "../App";
import Homepage from "../Pages/Home/Homepage";
import { lazy, Suspense } from "react";

const LoginComponent  = lazy(() => import("../Pages/Home/Login"));


export const routeList : RouteObject[] = [
    {
        element : <App /> , 
        path : '/' , 
        children : [
        {
            element : <Homepage /> ,
            index : true   , 
            path : '/'
        } , 
        {
            element : (
                <Suspense fallback={<div>loading...</div>}>
                    <LoginComponent />
                </Suspense>
            ) , 
            path: '/login'
        }
        ]
         }
];


