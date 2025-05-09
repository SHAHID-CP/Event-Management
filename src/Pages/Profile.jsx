import React, { use } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
    const {user,updateProfil} =use(AuthContext);

    
    const nmane=user.displayName || '';
    const eemail=user.email || '';
    const photour=user.photoURL || '';

    const hundleUpdate = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const photourl = e.target.photourl.value;
        if(!name){
            return ;
        }
        if(!photourl){
            return ;
        }

        const obj={
            displayName: name,
            photoURL: photourl,
        }

        updateProfil(obj)
        .then( ()=>{
            
            toast("profile update successfully!") ;
        })
    }

    return (
        <div className='mt-32'>
            <h2 className='text-5xl font-bold mb-12'>My Profile</h2>
            <div className='bg-gray-300 rounded-2xl mb-12'>
                <div className='text-2xl font-bold  p-4 '>
                    <p>Name:{nmane}</p>
                    <p>Email:{eemail}</p>
                    <p>Photo Url: <span className='text-xs  overflow-hidden text-ellipsis'>{photour}</span></p>
                </div>



            <div className="card w-full mx-auto   max-w-sm shrink-0 shadow-2xl border-2 border-orange-600">
            <h3 className="text-3xl text-center font-bold">Update Profile</h3>
            <div className="card-body">
                <form onSubmit={hundleUpdate} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />
                    <label className="label">Photo Url</label>
                    <input type="Text" name='photourl' className="input" placeholder="Photo Url" />
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
            </div>
            </div>



            </div>
        </div>
    );
};

export default Profile;