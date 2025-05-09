import React from 'react';

import { Link } from 'react-router';
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Icon = () => {
    return (
        <div className='flex justify-center pt-8'>
            <div className='flex gap-4'>
            <Link to='https://www.facebook.com/' target='_blank'><FaFacebookF className='bg-blue-600 rounded-full p-1' color='white' size={28} /></Link>
            <Link to='https://x.com/' target='_blank'><FaXTwitter className='p-1'  size={28} color='black' /></Link>
            <Link to='https://www.linkedin.com/' target='_blank'><FaLinkedinIn className='bg-blue-500 rounded-full p-1' size={28}/></Link>
            <Link to='https://www.youtube.com/' target='_blank'><FaYoutube className='bg-red-600 rounded-full p-1' size={28} color='white' /></Link>
            </div>
        </div>
    );
};

export default Icon;