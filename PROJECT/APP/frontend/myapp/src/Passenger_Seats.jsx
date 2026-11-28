import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import './index.css'
import { useNavigate } from 'react-router-dom'

const Passenger_Seats = () => {
    const[seatnumber,setSeatnumber]= useState('')
    const navigate=useNavigate()
    const location =useLocation()
    const id=location.state?.id                                     //flight id holding
    const passenger_data=location.state?.passengerdetails            //passenger data holding
    const date=location.state?.date             
                          //date holding


    const[data,setData]=useState({
        flight_id:id,
        passenger_name:passenger_data.passenger_name,
        passenger_age:passenger_data.passenger_age,
        passenger_email:passenger_data.passenger_email,
        departure_date:date,
        arrival_date:date
        

    })

    function post_passenger_details(){
       
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/passengers_data/',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...data,seatnumber:seatnumber})
        })
        .then((res)=>res.json())
        .then((data)=>{console.log('successuflly saved',data) 
            navigate('/booking_success')
        })
        .catch((error)=>console.log(error))
    }




  return (
    <div className='seats'>
        <h1>Select Your Seat</h1>
        
        <div>
            <button onClick={()=>setSeatnumber('A1')}>A1</button>
            <button onClick={()=>setSeatnumber('A2')}>A2</button>
            <button onClick={()=>setSeatnumber('A3')}>A3</button>
            <button onClick={()=>setSeatnumber('A4')}>A4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('B1')}>B1</button>
            <button onClick={()=>setSeatnumber('B2')}>B2</button>
            <button onClick={()=>setSeatnumber('B3')}>B3</button>
            <button onClick={()=>setSeatnumber('B4')}>B4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('C1')}>C1</button>
            <button onClick={()=>setSeatnumber('C2')}>C2</button>
            <button onClick={()=>setSeatnumber('C3')}>C3</button>
            <button onClick={()=>setSeatnumber('C4')}>C4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('D1')}>D1</button>
            <button onClick={()=>setSeatnumber('D2')}>D2</button>
            <button onClick={()=>setSeatnumber('D3')}>D3</button>
            <button onClick={()=>setSeatnumber('D4')}>D4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('E1')}>E1</button>
            <button onClick={()=>setSeatnumber('E2')}>E2</button>
            <button onClick={()=>setSeatnumber('E3')}>E3</button>
            <button onClick={()=>setSeatnumber('E4')}>E4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('F1')}>F1</button>
            <button onClick={()=>setSeatnumber('F2')}>F2</button>
            <button onClick={()=>setSeatnumber('F3')}>F3</button>
            <button onClick={()=>setSeatnumber('F4')}>F4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('G1')}>G1</button>
            <button onClick={()=>setSeatnumber('G2')}>G2</button>
            <button onClick={()=>setSeatnumber('G3')}>G3</button>
            <button onClick={()=>setSeatnumber('G4')}>G4</button>
        </div>
        <div>

            <button onClick={()=>setSeatnumber('H1')}>H1</button>
            <button onClick={()=>setSeatnumber('H2')}>H2</button>
            <button onClick={()=>setSeatnumber('H3')}>H3</button>
            <button onClick={()=>setSeatnumber('H4')}>H4</button>
        </div>
        <div>
            <button onClick={()=>setSeatnumber('I1')}>I1</button>
            <button onClick={()=>setSeatnumber('I2')}>I2</button>
            <button onClick={()=>setSeatnumber('I3')}>I3</button>
            <button onClick={()=>setSeatnumber('I4')}>I4</button>

        </div>

        <button onClick={post_passenger_details}>Proceed TO Book</button>
    </div>

  )
}

export default Passenger_Seats