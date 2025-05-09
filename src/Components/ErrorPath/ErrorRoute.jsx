import React from 'react';
import { Link, useRouteError } from 'react-router';

const ErrorRoute = () => {
    const error = useRouteError();
    return (
        <div className='py-24 text-center bg-gray-300'>
                <img className='mx-auto' src="https://i.ibb.co.com/fzcnt26R/er404-Photoroom.png" alt="" />
                <h1 className='mb-8 text-7xl font-thin text-gray-900'>
                    {error?.status || 404}
                </h1>
                <p className='mb-3 md:mb-8 text-xl font-bold text-gray-900 md:text-2xl'>
                    {error?.error?.message || 'Something Went Wrong!'}
                </p>
                <Link className="btn bg-red-500 rounded-full text-white text-xl font-bold" to='/'>
                    Go to Homepage
                </Link>
            </div>
    );
};

export default ErrorRoute;