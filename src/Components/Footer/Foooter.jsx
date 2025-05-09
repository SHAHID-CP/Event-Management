import React from 'react';
import Icon from './Icon';
import { Link } from 'react-router';

const Foooter = () => {
    return (

        <div className=' bg-gray-300'>
            <div className='min-h-62 w-11/12 mx-auto p-5'>
                
                <Icon></Icon>
                
                
               <div className='text-center font-semibold flex flex-wrap justify-center gap-2 mt-6'>
               <p>
                    <Link>About</Link>
                </p>
                <p>
                    <Link>Blog</Link>
                </p>
                <p>
                    <Link>Help</Link>
                </p>
                <p>
                    <Link>Terms</Link>
                </p>
                <p>
                    <Link>Privacy</Link>
                </p>
                <p>
                    <Link>Developer</Link>
                </p>
            </div>
            <p className='text-center font-bold mt-8'>© 2025 Eventbrite All rights reserved.</p>  




            </div> 
        </div>
       
    );
};

export default Foooter;

// 