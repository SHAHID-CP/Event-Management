import React, { use } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Logo from '../Logo';
import { AuthContext } from '../../Contexts/AuthContext';
import LoadingEle from '../Loading/LoadingEle';

const Navbar = () => {
    const {user,logoutUser,loading} =use(AuthContext)
    const navi= useNavigate();
    const userPhoto=user?.photoURL;
    const userNamed=user?.displayName;
    
    if(loading){
        <LoadingEle></LoadingEle>
        return ;
    }
    
    const hundle = ()=>{
        logoutUser() ;
    }
    
    const navihundle= ()=>{
        navi('/login') ;
    }
    return (
        <div className='navbar p-0 bg-black shadow-sm  mx-auto px-8 md:px-12 lg:px-16 xl:px-24 py-3'>
        <div className='navbar-start'>
        <div className='dropdown'>
            <div
            tabIndex={0}
            role='button'
            className='cursor-pointer mr-2 lg:hidden'
            >
            <svg
                xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 text-white' fill='none' viewBox='0 0 24 24' stroke='currentColor' >
                {' '}
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h8m-8 6h16'
                />{' '}
            </svg>
            </div>





            <div
            tabIndex={0}
            className='menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow'
            >
                <ul>

            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600' : '' } to='/' >
                Home
                </NavLink>
            </li>

            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600' : '' } to='/profile' >
                My Profile
                </NavLink>
            </li>
            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600' : '' } to='/pricing' >
                Priceing
                </NavLink>
            </li>
            </ul>
            <button onClick={user ? hundle : navihundle} className='btn btn-primary'>{user? 'Logoout' : 'Login'}</button>
            </div>

            
        </div>

        <Link to='/' >
            <Logo></Logo>
        </Link>
        </div>

        <div className='navbar-center hidden lg:flex'>
        <ul className='menu menu-horizontal px-1 text-xl font-medium'>
            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-white' } to='/' >
                Home
                </NavLink>
            </li>

            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-white' } to='/profile' >
                My Profile
                </NavLink>
            </li>
            <li>
                <NavLink className={({ isActive }) => isActive ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-white' } to='/pricing' >
                Priceing
                </NavLink>
            </li>
        </ul>
        </div>

        <div className="navbar-end hidden lg:flex">
            <button onClick={user ? hundle : navihundle} className="btn bg-gray-300 rounded-full border-none text-[#ff5835] text-xl font-bold">{user? 'Logoout' : 'Login'}</button>
        </div>
        <div className={`not-lg:navbar-end ${user ? 'flex' : 'hidden'}  hover:tooltip tooltip-bottom`} data-tip={userNamed}>
            <div className={`avatar online sm:ml-2 ${user ? 'flex' : 'hidden'} `}>
                <div className={`w-10 rounded-full border-2 border-[#ff5835] ${user ? 'block' : 'hidden'}  `} >
                    
                    {
                        userPhoto && <img src={userPhoto} alt='No photo' />
                    }
                    

                </div>
           </div>
        </div>
        

    </div>
    );
};

export default Navbar;

// https://i.ibb.co.com/SwjHYQgy/law10.jpg