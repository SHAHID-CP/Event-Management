import React from 'react';
import { toast } from 'react-toastify';

const ReservedSeat = ({thumbnail}) => {
    const hundleSuc= e =>{
        e.preventDefault();
        
        toast("Book successfull!") ;
       
    }
    return (
    <div className="  not-sm:max-w-96 not-sm:mx-auto shadow-sm mb-6 sm:mb-16 sm:flex "  >
        <div className=''>
                <img className='' src={thumbnail} alt="Shoes" />
        </div>


        <div className="card bg-gray-300 grow  shadow-2xl border-2 border-orange-600">
            <h3 className="text-3xl text-center font-bold">Reserve a Seat</h3>
            <div className="card-body">
                <form onSubmit={hundleSuc}  className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name' className="input" placeholder="Name" />
                    <label className="label">Password</label>
                    <input type="email" name='email' className="input" placeholder="Email" />

                    <button className="btn btn-neutral mt-4">Book Seat</button>
                </form>
            </div>
        </div>
        
    </div>
            
    );
};

export default ReservedSeat;