import React from 'react'
import { useState,useEffect } from 'react'
import Flight_Countdown from './Timer'
import { useNavigate } from 'react-router-dom'
const Flight_Status = () => {

    const[flightstatus,setFlightstatus]=useState([])
    const navigate =useNavigate()

    function displaying_flight_status(){
    fetch('https://indian-airport-operations-management.onrender.com/api/v1/display_ticket/')
    .then((res)=>res.json())
    .then((data)=>setFlightstatus(data))
    .catch((error)=>console.log(error))
    
    }

    useEffect(()=>{
        displaying_flight_status()
    },[])



  return (
    <div>
        <button onClick={()=>navigate('/')}>Back To Home</button>
        <div className='flight_status_container'>
            
             
        {
            flightstatus.map((status)=>(
                
                
                <div className='flight_status_card' key={status.id}>
                     <Flight_Countdown departure_date={status.departure_date} departure_time={status.departure_time}/>
                    {/* <p className='booking_id'>Bookin id{status.booking_id}</p> */}
                    <p className='booking_name'>Passenger Name :-{status.name}</p>
                    <p className='booking_email'>Passenger Email :-{status.email}</p>
                    <p className='booking_source'>Source :-{status.source}</p>
                    <p className='booking_destination'>Destination :-{status.destination}</p>
                    {/* <p className='departure_date'>Departure Date :={status.departure_date}</p> */}
                    <p className='booking_departure'>Departure Time:-{status.departure_time}</p>
                    {/* <p className='arrival_date'>Arrival Date :-{status.arrival_date}</p> */}
                    <p className='booking_arrival'>Arrival Time:-{status.arrival_time}</p>
                    
                
                </div>
            ))
        }
        </div>
        <button onClick={()=>navigate('/passenger_portal')}>Back</button>

    </div>
  )
}

export default Flight_Status