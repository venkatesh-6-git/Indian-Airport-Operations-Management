import React from 'react'
import { useState ,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const My_Lugguage = () => {
    const navigate=useNavigate()

    const[passenerticketandlugguage,setPassengerticketandlugguage] =useState([])

    function show_passengger_luggage(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/posting_luggage/')
        .then((r)=>r.json())
        .then((data)=>setPassengerticketandlugguage(data))
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        show_passengger_luggage()
    },[])


  return (
    <div>
        <h1>MY Luggage Details</h1>
        <table>
            <tr>
                <th>Passenger Name</th>
                <th>Passenger Email</th>
                <th>Flight Number</th>
              

                <th>Source </th>
                <th>Destination</th>
                <th>Luggage Type</th>
                <th>Number of Bags</th>
                <th>Total Weight</th>
            </tr>
            {
                passenerticketandlugguage.map((passenger)=>(
                    <tr>
                        <td>{passenger.passenger.name}</td>
                        <td>{passenger.passenger.email}</td>
                        <td>{passenger.passenger.flight.flight_number}</td>
                        <td>{passenger.passenger.flight.source}</td>
                        <td>{passenger.passenger.flight.destination}</td>
                        <td>{passenger.luggage_type}</td>
                        <td>{passenger.number_of_bags}</td>
                        <td>{passenger.total_weight}</td>
                        
                    </tr>
                ))
            }
        </table>
        <button onClick={()=>navigate('/passenger_portal')}>Back</button>
    </div>
  )
}

export default My_Lugguage