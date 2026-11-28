import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Passenger_Luggage = () => {

    const [passengerdata, setPassengerdata] = useState([])
    const navigate = useNavigate()

    const [luggageDetails, setLuggageDetails] = useState({})

    // Getting passenger booking data
    function getting_passenger_data() {

        fetch('https://indian-airport-operations-management.onrender.com/api/v1/display_ticket')
            .then((resp) => resp.json())
            .then((data) => {
                console.log(data)
                setPassengerdata(data)
            })
            .catch((error) => console.log(error))
    }

    useEffect(() => {
        getting_passenger_data()
    }, [])

    // Handling luggage input changes separately for each passenger
    function handle_luggage_change(booking_id, field, value) {

        setLuggageDetails((prev) => ({
            ...prev,
            [booking_id]: {
                ...prev[booking_id],
                [field]: value
            }
        }))
    }

    // Posting luggage details
    function postin_passenger_data(booking_id) {

        const details = luggageDetails[booking_id] || {}

        if (
            !details.luggage_type ||
            !details.number_of_bags ||
            !details.total_weight
        ) {
            alert('Please fill all luggage details')
            return
        }

        fetch('https://indian-airport-operations-management.onrender.com/api/v1/posting_luggage/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                'booking_id': booking_id,
                'luggage_type': details.luggage_type,
                'number_of_bags': details.number_of_bags,
                'total_weight': details.total_weight
            })
        })
            .then((r) => r.json())
            .then((d) => {

                alert('Luggage added success')

                setLuggageDetails((prev) => ({
                    ...prev,
                    [booking_id]: {
                        luggage_type: '',
                        number_of_bags: '',
                        total_weight: ''
                    }
                }))

                navigate('/my_luggage')
            })
            .catch((error) => console.log(error))
    }

    return (

        <div>

            <h1>Add Your Luggage Here</h1>

            <div>

                <table>

                    <thead>
                        <tr>
                            <th>Booking id</th>
                            <th>Passenger_Name</th>
                            <th>Passenger_Email</th>
                            <th>Passenger Luggage Type</th>
                            <th>Number OF Bags</th>
                            <th>Total Weight</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            passengerdata.map((passenger) => {

                                const bookingId = passenger.booking_id

                                const details = luggageDetails[bookingId] || {}

                                return (

                                    <tr key={bookingId}>

                                        <td>{passenger.booking_id}</td>

                                        <td>{passenger.name}</td>

                                        <td>{passenger.email}</td>

                                        <td>

                                            <select
                                                value={details.luggage_type || ''}
                                                onChange={(e) =>
                                                    handle_luggage_change(
                                                        bookingId,
                                                        'luggage_type',
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="">
                                                    Select luggage type
                                                </option>

                                                <option value="Cabin baggage">
                                                    Cabin baggage
                                                </option>

                                                <option value="Checked baggage">
                                                    Checked baggage
                                                </option>

                                                <option value="Carry-on baggage">
                                                    Carry-on baggage
                                                </option>

                                                <option value="Personal item">
                                                    Personal item
                                                </option>

                                                <option value="Excess baggage">
                                                    Excess baggage
                                                </option>

                                                <option value="Special baggage">
                                                    Special baggage
                                                </option>

                                                <option value="Fragile baggage">
                                                    Fragile baggage
                                                </option>

                                                <option value="Sports equipment">
                                                    Sports equipment
                                                </option>

                                                <option value="Musical instruments">
                                                    Musical instruments
                                                </option>

                                                <option value="Infant baggage">
                                                    Infant baggage
                                                </option>

                                            </select>

                                        </td>

                                        <td>

                                            <input
                                                type="number"
                                                value={details.number_of_bags || ''}
                                                placeholder="Number of bags"
                                                onChange={(e) =>
                                                    handle_luggage_change(
                                                        bookingId,
                                                        'number_of_bags',
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </td>

                                        <td>

                                            <input
                                                type="number"
                                                value={details.total_weight || ''}
                                                placeholder="Total weight"
                                                onChange={(e) =>
                                                    handle_luggage_change(
                                                        bookingId,
                                                        'total_weight',
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </td>

                                        <td>

                                            <button
                                                onClick={() =>
                                                    postin_passenger_data(bookingId)
                                                }
                                            >
                                                ADD Luggage
                                            </button>

                                        </td>

                                    </tr>

                                )
                            })
                        }

                    </tbody>

                </table>

            </div>

            <button onClick={() => navigate('/passenger_portal')}>
                Back
            </button>

        </div>
    )
}

export default Passenger_Luggage