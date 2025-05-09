import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';
import LoadingEle from '../Components/Loading/LoadingEle';

const PrivateRoute = ({children}) => {
    const {user,loading}= use(AuthContext);
    const location= useLocation();

    if(loading){
        return <LoadingEle></LoadingEle>
    }
    if(!user){
        return <Navigate state={location?.pathname} to="/login"></Navigate>
    }
    return children;
};

export default PrivateRoute;