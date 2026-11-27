import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Plane, Mail, Bell } from 'lucide-react'
import './index.css'

const Booking_Success = () => {

    const navigate = useNavigate()

    return (
        <div className="booking_success_container">

            <div className="booking_success_card">

                <div className="booking_success_icon">
                    <CheckCircle size={75} />
                </div>

                <h1>Booking Confirmed!</h1>

                <h2>Your Flight Booking Was Successful</h2>

                <p className="booking_success_message">
                    Thank you for choosing Indian Airlines.
                    Your flight booking has been successfully completed.
                </p>

                <div className="booking_success_information">

                    <div>
                        <Plane size={22} />
                        <p>You will be notified regarding any flight updates.</p>
                    </div>

                    <div>
                        <Mail size={22} />
                        <p>Your ticket confirmation will be sent to your registered email address.</p>
                    </div>

                    <div>
                        <Bell size={22} />
                        <p>Please check your email regularly for important travel notifications.</p>
                    </div>

                </div>

                <h3>Thank you for flying with Indian Airlines!</h3>

                <button onClick={() => navigate('/my_booking')}>
                    My Bookings
                </button>

            </div>

        </div>
    )
}

export default Booking_Success