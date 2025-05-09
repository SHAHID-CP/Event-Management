import { createBrowserRouter } from "react-router";
import Root from "../RootLayaot/Root";
import ErrorRoute from "../Components/ErrorPath/ErrorRoute";
import Home from "../Components/Home/Home";
import Login from "../Components/login";
import Register from "../Components/Register";
import LoadingEle from "../Components/Loading/LoadingEle";
import EventDetails from "../Components/Home/EventDetails";
import PrivateRoute from "../PrivateRoutes/PrivateRoute";
import Profile from "../Pages/Profile";
import Priceing from "../Pages/Priceing";
import Foorget from "../Components/Home/Foorget";



const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <ErrorRoute></ErrorRoute>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                hydrateFallbackElement: <LoadingEle></LoadingEle>,
                loader: () => fetch('../eventss.json'),
            },
            {
                path: '/profile',
                element:<PrivateRoute><Profile></Profile></PrivateRoute> ,
            },
            {
                path: '/pricing',
                element: <PrivateRoute><Priceing></Priceing></PrivateRoute>,
            },
            {
                path: '/register',
                element: <Register></Register> ,
            },
            {
                path: '/login',
                element: <Login></Login> ,
            },
            {
                path: '/forget',
                element: <Foorget></Foorget>,
            },
            {
                path: '/eventdetails/:id',
                element: <PrivateRoute><EventDetails></EventDetails></PrivateRoute>,
                hydrateFallbackElement: <LoadingEle></LoadingEle>,
                loader: () => fetch('../eventss.json'),
            },
        ]
    },
])

export default router