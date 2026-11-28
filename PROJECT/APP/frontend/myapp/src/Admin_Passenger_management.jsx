import React from 'react'
import { useState,useEffect } from 'react'
import './index.css'
import { useNavigate } from 'react-router-dom'


const Admin_Passenger_management = () => {
    const[passengerdetils,setPassengerdetails] =useState([])
    const navigate=useNavigate()
    // admin editing passengers
    const[editpassengerid,setEditpassengerid] =useState([])
    // const[editpassengername,setEditpassengername] =useState([])
    const[editdeparturedate,setEditdeparturedate] = useState([])
    const[editdeparturetime,setEditdeparturetime] = useState([])
    const[editarrivaldate,setEditarrivaldate] =useState([])
    const[editarrivaltime,setEditarrivaltime] =useState([])
    const[editpassengertoggle,setEditpassengertoggle] = useState(false)


    // search passenger by flight
    const[adminsearchpassenger,setAdminsearchpassenger] =useState('')



const [passengerDropdown, setPassengerDropdown] = useState(false)





function admin_editing_departure_time(passenger){
    setEditpassengerid(passenger.flight_id)
    setEditdeparturedate(passenger.departure_date)
    setEditdeparturetime(passenger.departure_time)
    setEditarrivaldate(passenger.arrival_date)
    setEditarrivaltime(passenger.arrival_time)

    setEditpassengertoggle(true)
}


function admin_updating(){
    fetch(`https://indian-airport-operations-management.onrender.com/api/v1/fetch_passengers/${editpassengerid}/`,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
            departure_date:editdeparturedate,
            departure_time:editdeparturetime,
            arrival_date:editarrivaldate,
            arrival_time:editarrivaltime

        })
    })
    .then((resp)=>resp.json())
    .then((data)=>{alert('successfully')
        
        setEditdeparturedate('')
        setEditdeparturetime('')
        setEditarrivaldate('')
        setEditarrivaltime('')
        setEditpassengertoggle(false)
        fetch_passengers_details()
    })

}




    function fetch_passengers_details(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/fetch_passengers/')
        .then((resp)=>resp.json())
        .then((data)=>setPassengerdetails(data))
        .catch((error)=>console.log(error))
    }

    useEffect(()=>{
        fetch_passengers_details()
    },[])





    function admin_search_passenger(){
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/admin_searching_passenger/',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({adminsearchpassenger:adminsearchpassenger})

        })
        .then((resp)=>resp.json())
        .then((data)=>setPassengerdetails(data))
        setAdminsearchpassenger('')


    }


    function admin_deleteting_passenger(id){
        fetch(`https://indian-airport-operations-management.onrender.com/api/v1/delete_passenger/${id}/`,{
            method:'DELETE'
        })
        .then((resp)=>resp.json())
        .then((data)=>alert('deleted success'))
        .catch((error)=>console.log(error))
    }



  return (
    <div>
        <h1>Total Passengers: {passengerdetils.length}</h1>

        {
            editpassengertoggle &&(


                <div className='admin_editing_passenger_flight_info'>
                {/* <h1>Passenger Name</h1> */}
                {/* <input type='text' value={editpassengername} onClick={(e)=>setEditpassengername(e.target.value)} /> */}
                <h1>Departure Date</h1>
                <input type='text' value={editdeparturedate} onChange={(e)=>setEditdeparturedate(e.target.value)} />
                <h1>Departure Time</h1>
                <input type='text' value={editdeparturetime} onChange={(e)=>setEditdeparturetime(e.target.value)} />
                <h1>Arrival Date</h1>
                <input type='text' value={editarrivaldate} onChange={(e)=>setEditarrivaldate(e.target.value)} />
                <h1>Arrival Time</h1>
                <input type='text' value={editarrivaltime} onChange={(e)=>setEditarrivaltime(e.target.value)} />
                <div>
                <button onClick={()=>setEditpassengertoggle(false)} className='admin_clearing_button'>Clear</button>
                <button onClick={admin_updating} className='admin_updating_button'>Update</button>
                </div>

                </div>
            )
        }



























<div className='admin_search_passenger_container'>

    <div className='admin_passenger_input_wrapper'>

        <input
            type='text'
            value={adminsearchpassenger}
            placeholder='Search Passengers by Airline'
            className='admin_passenger_search_bar'
            onChange={(e) => setAdminsearchpassenger(e.target.value)}
            onFocus={() => setPassengerDropdown(true)}
            onBlur={() => setTimeout(() => setPassengerDropdown(false), 150)}
        />

        {passengerDropdown && (
            <div className='admin_passenger_dropdown'>

                {['Air India', 'Akasa Air', 'Indigo']
                    .filter((airline) =>
                        airline.toLowerCase().includes(adminsearchpassenger.toLowerCase())
                    )
                    .map((airline) => (
                        <div
                            key={airline}
                            className='admin_passenger_dropdown_option'
                            onMouseDown={() => {
                                setAdminsearchpassenger(airline)
                                setPassengerDropdown(false)
                            }}
                        >
                            {airline}
                        </div>
                    ))}

            </div>
        )}

    </div>

    <button
        className='admin_search_passenger_button'
        onClick={admin_search_passenger}
    >
        🔍︎Search
    </button>

</div>


        
        {
            <table className='admin_passenger_table'>
                
                <tr className='admin_passenger_table_heading'>
                    
                       <th>Passenger Name</th>
                       <th>Passenger Email</th>
                       <th>Passenger Source</th>
                       <th>Passenger Destination</th>
                       <th>Passenger Flight</th>
                       <th>Passenger Flight Number</th>
                       <th>Departure Date</th>
                       <th>Departure Time</th>
                       <th>Arrival Date</th>
                       <th>Arrival Time</th>
                       <th>Actions</th>
                </tr>
            

                
                    {
                        passengerdetils.map((passenger)=>(

                        
                            <tr className='admin_passenger_table_row' key={passenger.booking_id}>
                            
                                <td>{passenger.name}</td>
                                <td>{passenger.email}</td>
                                <td>{passenger.source}</td>
                                <td>{passenger.destination}</td>
                                <td>{passenger.airline}</td>
                                <td className='admin_passenger_flight_number'>{passenger.flight_number}</td>
                                <td>{passenger.departure_date}</td>
                                <td>{passenger.departure_time}</td>
                                <td>{passenger.arrival_date}</td>
                                <td>{passenger.arrival_time}</td>
                                <td><button onClick={()=>admin_editing_departure_time(passenger)} className='admin_passenger_edit_btn'>Edit</button> <button onClick={()=> {if(window.confirm('Are you sure want to delete')){admin_deleteting_passenger(passenger.booking_id)} else{alert('passenger not deleted')}}} className='admin_passenger_clear_btn'>Delete</button></td>
                            </tr>

                        
                        ))
                    }
                    
                
            </table>
        
        }
        
        
        <button className='admin_passenger_management_back' onClick={()=>navigate('/admin_portal')}>Back</button>


    </div>


  )
}

export default Admin_Passenger_management;


