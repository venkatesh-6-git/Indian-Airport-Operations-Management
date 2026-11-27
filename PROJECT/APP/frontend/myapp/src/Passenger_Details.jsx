import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
const Passenger_Details = () => {

    const navigate=useNavigate()

    const[passengerdetails,setPassengerdetails] = useState({
        passenger_name:'',
        passenger_age:'',
        passenger_email:''
    })

    const location =useLocation()
    const id= location.state?.id
    const date=location.state?.date   
                                                        // id accessed from display flights
    





  return (
    <div className='passenger_details'>Passenger_Details
        <h1>Passenger Name</h1>
        <input type='name' onChange={(e)=>setPassengerdetails({...passengerdetails,passenger_name:e.target.value})}/><br></br>
        <h1>Passenger Age</h1>
        <input type='age' onChange={(e)=>setPassengerdetails({...passengerdetails,passenger_age:e.target.value})}/><br></br>
        <h1>Passenger Email</h1>
        <input type ='email' onChange={(e)=>setPassengerdetails({...passengerdetails,passenger_email:e.target.value})}/><br></br><br></br>
        
        <button onClick={()=>navigate('/display_flights')}>Back</button>
        <button onClick={()=>navigate('/passenger_seats',{state:{id:id,date:date,passengerdetails:passengerdetails}})}>Proceed TO Book</button>
    </div>
  )
} 

export default Passenger_Details