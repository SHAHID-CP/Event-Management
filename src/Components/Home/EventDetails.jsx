import React from 'react';
import { Navigate, useLoaderData, useParams } from 'react-router';
import EventInfo from './EventInfo';

const EventDetails = () => {
    const data= useLoaderData();
    const {id} =useParams();
    const singEvent= data.find( eve=> eve.id === id)
    if(!singEvent){
        return <Navigate to='/'></Navigate>
    }
    return (
        <div>
            <EventInfo singEvent={singEvent}></EventInfo>
        </div>
    );
};

export default EventDetails;