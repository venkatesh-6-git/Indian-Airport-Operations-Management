
import React, { useState, useEffect } from 'react'
import './index.css'
import { useNavigate } from 'react-router-dom';

const My_Booking = () => {

    const [ticket, setTicket] = useState([]);
    const navigate = useNavigate();

    function passenger_ticket() {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/display_ticket/')
        .then((resp) => resp.json())
        .then((data) => setTicket(data))
        .catch((error) => console.log(error))
    }

    useEffect(() => {
        passenger_ticket()
    }, [])

    return (
        <div>
            <button onClick={()=>navigate('/flight_status')}>Check Flight Status</button>
           

            <div className='my_booking_container'>
                {
                    ticket.map((t) => {

                        const formattedDate = t.booking_date
                            ? new Date(t.booking_date).toLocaleString('en-IN', {
                                day: '2-digit',
                                month: 'long',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                                hour12: true,
                                timeZone: 'Asia/Kolkata'
                            })
                            : 'Not available';

                        return (
                            <div className='my_booking_card' key={t.booking_id}>
                                <p>id: {t.booking_id}</p>
                                <p>name: {t.name}</p>
                                <p>email: {t.email}</p>
                                <p>age: {t.age}</p>
                                <p>flight no: {t.flight_number}</p>
                                <p>airline: {t.airline}</p>
                                <p>source: {t.source}</p>
                                <p>destination: {t.destination}</p>
                                <p>price: {t.price}</p>
                                <p>departure date: {t.departure_date}</p>
                                <p>departure time: {t.departure_time}</p>
                                <p>arrival date: {t.arrival_date}</p>
                                <p>arrival time: {t.arrival_time}</p>
                                <p>duration: {t.duration}</p>
                                <p>Booking date: {formattedDate}</p>
                            </div>
                        )
                    })
                }
            </div>
             <button onClick={() => navigate('/passenger_portal')}>Back</button>
        </div>
    )
}

export default My_Booking
