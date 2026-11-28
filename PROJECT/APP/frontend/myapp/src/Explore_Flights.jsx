import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Explore_Flights = () => {

    const navigate=useNavigate()


    const[exploreflights,setExploreflights] =useState([])


    function explore_flights(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/flights/')
        .then((resp)=>resp.json())
        .then((data)=>setExploreflights(data.data))
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        explore_flights()
    },[])




  return (
    <div>
        <div className='explore_flights_container'>
            {
                exploreflights.map((flight)=>(
                    <div key={flight.id} className='explore_flights_card'>
                        <h1>{flight.airline}</h1>


                       <div className='explore_flights_source'>
                        <h2>{flight.source}</h2>
                         <h3>{flight.departure_time}</h3>
                        </div>

                        <div className='explore_flights_duration'>
                        <h2>---------✈------------</h2>
                        <h4>{flight.duration}</h4>
                        </div>


                        <div className='explore_flights_destination'>
                        <h2>{flight.destination}</h2>
                        <h3>{flight.arrival_time}</h3>
                        </div>

                       <div className='explore_flights_button'>
                        <button onClick={()=>navigate('/display_flights')}>Explore Now ➜</button>
                        </div>
                    </div>
                ))
            }
        </div>
        <button onClick={()=>navigate('/passenger_portal')}>Back</button>
    </div>
  )
}

export default Explore_Flights