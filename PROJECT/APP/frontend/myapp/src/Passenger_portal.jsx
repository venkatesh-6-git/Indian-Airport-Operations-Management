import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Compass,
    Plane,
    Ticket,
    Activity,
    Luggage,
    BriefcaseBusiness
} from 'lucide-react'

const Passenger_portal = () => {

    const navigate = useNavigate()

    return (
        <div>
            <button onClick={() => navigate('/home')}>back to home</button>

            <div className='passenger_portal_container'>

                <div className='passenger_card'>
                    <Compass size={40} />
                    <h1>explore flights</h1>
                    <button onClick={() => navigate('/explore_flights')}>click Here</button>
                </div>

                <div className='passenger_card'>
                    <Plane size={40} />
                    <h1>book flights</h1>
                    <button onClick={() => navigate('/display_flights')}>click Here</button>
                </div>

                <div className='passenger_card'>
                    <Ticket size={40} />
                    <h1>View bookings</h1>
                    <button onClick={() => navigate('/my_booking')}>Click Here</button>
                </div>

                <div className='passenger_card'>
                    <Activity size={40} />
                    <h1>flight status</h1>
                    <button onClick={() => navigate('/flight_status')}>Click Here</button>
                </div>

                <div className='passenger_card'>
                    <Luggage size={40} />
                    <h1>Add Luggage/Baggage</h1>
                    <button onClick={() => navigate('/passenger_luggage')}>Click Here</button>
                </div>

                <div className='passenger_card'>
                    <BriefcaseBusiness size={40} />
                    <h1>My Luggage/Baggage</h1>
                    <button onClick={() => navigate('/my_luggage')}>Click Here</button>
                </div>

            </div>
        </div>
    )
}

export default Passenger_portal