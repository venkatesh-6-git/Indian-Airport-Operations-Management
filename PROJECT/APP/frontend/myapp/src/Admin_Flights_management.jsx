import React, { useState, useEffect } from 'react'
import './index.css'

// Reusable custom dropdown
const AdminDropdown = ({ label, value, options, onChange, placeholder }) => {

    const [isOpen, setIsOpen] = useState(false)

    const filteredOptions = options.filter((option) =>
        option.toLowerCase().includes(value.toLowerCase())
    )

    return (
        <div className="admin_dropdown_wrapper">

            <h2>{label}</h2>

            <input
                type="text"
                className="admin_search_input"
                value={value}
                placeholder={placeholder}
                onChange={(e) => {
                    onChange(e.target.value)
                    setIsOpen(true)
                }}
                onFocus={() => setIsOpen(true)}
                onBlur={() => {
                    setTimeout(() => setIsOpen(false), 150)
                }}
                autoComplete="off"
            />

            {isOpen && filteredOptions.length > 0 && (
                <div className="admin_custom_dropdown">

                    {filteredOptions.map((option, index) => (
                        <div
                            key={index}
                            className="admin_dropdown_option"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                                onChange(option)
                                setIsOpen(false)
                            }}
                        >
                            {option}
                        </div>
                    ))}

                </div>
            )}

            {isOpen && value !== '' && filteredOptions.length === 0 && (
                <div className="admin_custom_dropdown">
                    <div className="admin_no_option">
                        No matching options
                    </div>
                </div>
            )}

        </div>
    )
}


const Admin_Flights_management = () => {

    // Display flights

    const [adminflights, setAdminflights] = useState([])

    function admin_flights() {

        fetch('https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/flights/')
            .then((resp) => resp.json())
            .then((data) => setAdminflights(data.data))
            .catch((error) => console.log(error))

    }

    useEffect(() => {
        admin_flights()
    }, [])


    // Flight search states

    const [searchsource, setSearchsource] = useState('')
    const [searchdestination, setSearchdestination] = useState('')
    const [searchairline, setSearchairline] = useState('')


    // Search with airline

    function admin_flight_search() {

        fetch('https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/admin_flight_search/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source: searchsource,
                destination: searchdestination,
                airline: searchairline
            })
        })
            .then((res) => res.json())
            .then((data) => {
                setAdminflights(data)
            })
            .catch((error) => console.log(error))

    }


    // Search using source and destination

    function admin_flight_search_only_source_destination() {

        fetch('https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/admin_flight_search/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source: searchsource,
                destination: searchdestination
            })
        })
            .then((resp) => resp.json())
            .then((data) => {
                setAdminflights(data)
            })
            .catch((error) => console.log(error))

    }


    // Airport and airline dropdown options

    const airportOptions = [
        'Visakhapatnam',
        'Hyderabad',
        'Bengaluru',
        'Chennai',
        'Mumbai',
        'Kochi',
        'Goa',
        'Pune',
        'Delhi',
        'Kolkata',
        'Ahmedabad'
    ]

    const airlineOptions = [
        'Indigo',
        'Air India',
        'Akasa Air',
        'King Fisher'
    ]


    // Add flight states

    const [addairline, setAddairline] = useState('')
    const [addflightnumber, setAddflightnumber] = useState('')
    const [addflightsource, setAddflightsource] = useState('')
    const [addflightdestination, setAddflightdestination] = useState('')
    const [addflightdeparture, setAddflightdeparture] = useState('')
    const [addflightarrival, setAddflightarrival] = useState('')
    const [addflightduration, setAddflightduration] = useState('')
    const [addflightprice, setAddflightprice] = useState('')

    const [addtoggle, setAddToggle] = useState(false)


    // Add new flight

    function admin_is_adding_flight() {

        fetch('https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/admin_adding_flight/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                airline: addairline,
                flight_number: addflightnumber,
                source: addflightsource,
                destination: addflightdestination,
                departure_time: addflightdeparture,
                arrival_time: addflightarrival,
                duration: addflightduration,
                price: addflightprice
            })
        })
            .then((resp) => resp.json())
            .then((data) => {

                alert('success')

                setAddairline('')
                setAddflightnumber('')
                setAddflightsource('')
                setAddflightdestination('')
                setAddflightdeparture('')
                setAddflightarrival('')
                setAddflightprice('')
                setAddflightduration('')

                setAddToggle(false)

                admin_flights()

            })
            .catch((error) => console.log(error))

    }


    // Edit flight states

    const [editflightid, setEditflightid] = useState('')
    const [editairline, setEditairline] = useState('')
    const [editflightnumber, setEditflightnumber] = useState('')
    const [editflightsource, setEditflightsource] = useState('')
    const [editflightdestination, setEditflightdestination] = useState('')
    const [editflightdeparture, setEditflightdeparture] = useState('')
    const [editflightarrival, setEditflightarrival] = useState('')
    const [editflightduration, setEditflightduration] = useState('')
    const [editflightprice, setEditflightprice] = useState('')

    const [edittoggle, setEdittoggle] = useState(false)


    // Get selected flight data

    function edit_flight_data(flight) {

        setEditflightid(flight.id)
        setEditairline(flight.airline)
        setEditflightnumber(flight.flight_number)
        setEditflightsource(flight.source)
        setEditflightdestination(flight.destination)
        setEditflightdeparture(flight.departure_time)
        setEditflightarrival(flight.arrival_time)
        setEditflightduration(flight.duration)
        setEditflightprice(flight.price)

        setEdittoggle(true)

    }


    // Update flight (PUT)

    function update_flight_data() {

        fetch(`https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/flights/${editflightid}/`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                airline: editairline,
                flight_number: editflightnumber,
                source: editflightsource,
                destination: editflightdestination,
                price: editflightprice,
                departure_time: editflightdeparture,
                arrival_time: editflightarrival,
                duration: editflightduration
            })
        })
            .then((resp) => resp.json())
            .then((data) => {

                alert('successfully updated')

                setEditflightid('')
                setEditairline('')
                setEditflightnumber('')
                setEditflightsource('')
                setEditflightdestination('')
                setEditflightdeparture('')
                setEditflightarrival('')
                setEditflightduration('')
                setEditflightprice('')

                setEdittoggle(false)

                admin_flights()

            })
            .catch((error) => console.log(error))

    }


    // Delete flight (DELETE)

    function delete_flight(id) {

        fetch(`https://indian-airport-operations-management.onrender.comhttps://indian-airport-operations-management.onrender.com/api/v1/flights/${id}/`, {
            method: 'DELETE'
        })
            .then((resp) => {

                if (!resp.ok) {
                    throw new Error('Flight deletion failed')
                }

                if (resp.status === 204) {
                    return null
                }

                return resp.json()

            })
            .then(() => {

                alert('successfully deleted')

                admin_flights()

            })
            .catch((error) => {
                console.log(error)
            })

    }


    return (

        <div>

            {/* Normal flight management interface */}

            {!addtoggle && !edittoggle && (
                <>

                    {/* Total flights */}

                    <div className='total_flights_info'>
                        <h3>Total flights</h3>
                        <h3>{adminflights.length}</h3>
                    </div>


                    {/* Add Flight button */}

                    <button onClick={() => setAddToggle(true)}>
                        +Add Flight
                    </button>


                    {/* All flights heading */}

                    <h1>All Flights</h1>


                    {/* Custom flight search dropdowns */}

                    <div className='admin_flight_search_container'>

                        <div className='admin_flight_search'>

                            <AdminDropdown
                                label="Source"
                                value={searchsource}
                                options={airportOptions}
                                onChange={setSearchsource}
                                placeholder="Enter Source"
                            />

                            <AdminDropdown
                                label="Destination"
                                value={searchdestination}
                                options={airportOptions}
                                onChange={setSearchdestination}
                                placeholder="Enter Destination"
                            />

                            <AdminDropdown
                                label="Airline"
                                value={searchairline}
                                options={airlineOptions}
                                onChange={setSearchairline}
                                placeholder="Enter Airline"
                            />


                            <button onClick={() => {

                                if (searchairline === '') {
                                    admin_flight_search_only_source_destination()
                                }
                                else {
                                    admin_flight_search()
                                }

                            }}>
                                Search Flights
                            </button>

                        </div>

                    </div>


                    {/* Display flights */}

                    <div className='admin_flights_container'>

                        {adminflights.map((flight) => (

                            <div key={flight.id} className='admin_flights_card'>

                                <div className='admin_flights_name'>
                                    <h2>{flight.airline}</h2>
                                    <h2>{flight.flight_number}</h2>
                                </div>

                                <div className='admin_flights_body'>

                                    <div className='admin_flights_source'>
                                        <h2>{flight.source}</h2>
                                        <h3>🕛{flight.departure_time}</h3>
                                    </div>

                                    <div className='admin_flights_duration'>
                                        <h3>⏳{flight.duration}</h3>
                                    </div>

                                    <div className='admin_flights_destination'>
                                        <h2>{flight.destination}</h2>
                                        <h3>🕛{flight.arrival_time}</h3>
                                    </div>

                                </div>

                                <div className='admin_edit_delete_btn'>

                                    <button onClick={() => edit_flight_data(flight)}>
                                        Edit Flight
                                    </button>

                                    <button onClick={() => {

                                        if (window.confirm('Are you sure want to delete')) {
                                            delete_flight(flight.id)
                                        }
                                        else {
                                            alert('flight not deleted')
                                        }

                                    }}>
                                        Delete Flight
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                </>
            )}


            {/* Add flight form */}

            {addtoggle && (

                <div className='admin_flight_form'>

                    <h3>Add Airline</h3>
                    <input
                        type='text'
                        placeholder='Enter Airline'
                        value={addairline}
                        onChange={(e) => setAddairline(e.target.value)}
                    />

                    <h3>Add Flight Number</h3>
                    <input
                        type='text'
                        placeholder='Enter Flight Number'
                        value={addflightnumber}
                        onChange={(e) => setAddflightnumber(e.target.value)}
                    />

                    <h3>Add Source</h3>
                    <input
                        type='text'
                        placeholder='Enter Source'
                        value={addflightsource}
                        onChange={(e) => setAddflightsource(e.target.value)}
                    />

                    <h3>Add Destination</h3>
                    <input
                        type='text'
                        placeholder='Enter Destination'
                        value={addflightdestination}
                        onChange={(e) => setAddflightdestination(e.target.value)}
                    />

                    <h3>Add Departure Time</h3>
                    <input
                        type='text'
                        placeholder='Enter Departure Time'
                        value={addflightdeparture}
                        onChange={(e) => setAddflightdeparture(e.target.value)}
                    />

                    <h3>Add Arrival Time</h3>
                    <input
                        type='text'
                        placeholder='Enter Arrival Time'
                        value={addflightarrival}
                        onChange={(e) => setAddflightarrival(e.target.value)}
                    />

                    <h3>Add Ticket Price</h3>
                    <input
                        type='text'
                        placeholder='Enter Ticket Price'
                        value={addflightprice}
                        onChange={(e) => setAddflightprice(e.target.value)}
                    />

                    <h3>Add Duration</h3>
                    <input
                        type='text'
                        placeholder='Enter Duration'
                        value={addflightduration}
                        onChange={(e) => setAddflightduration(e.target.value)}
                    />

                    <div>
                        <button onClick={() => setAddToggle(false)}>
                            Cancel
                        </button>

                        <button onClick={admin_is_adding_flight}>
                            Add
                        </button>
                    </div>

                </div>

            )}


            {/* Edit flight form */}

            {edittoggle && (

                <div className='admin_edit_flight_interface'>

                    <h3>Edit Airline</h3>
                    <input
                        type='text'
                        value={editairline}
                        onChange={(e) => setEditairline(e.target.value)}
                    />

                    <h3>Edit Flight Number</h3>
                    <input
                        type='text'
                        value={editflightnumber}
                        onChange={(e) => setEditflightnumber(e.target.value)}
                    />

                    <h3>Edit Source</h3>
                    <input
                        type='text'
                        value={editflightsource}
                        onChange={(e) => setEditflightsource(e.target.value)}
                    />

                    <h3>Edit Destination</h3>
                    <input
                        type='text'
                        value={editflightdestination}
                        onChange={(e) => setEditflightdestination(e.target.value)}
                    />

                    <h3>Edit Departure Time</h3>
                    <input
                        type='text'
                        value={editflightdeparture}
                        onChange={(e) => setEditflightdeparture(e.target.value)}
                    />

                    <h3>Edit Arrival Time</h3>
                    <input
                        type='text'
                        value={editflightarrival}
                        onChange={(e) => setEditflightarrival(e.target.value)}
                    />

                    <h3>Edit Ticket Price</h3>
                    <input
                        type='text'
                        value={editflightprice}
                        onChange={(e) => setEditflightprice(e.target.value)}
                    />

                    <h3>Edit Duration</h3>
                    <input
                        type='text'
                        value={editflightduration}
                        onChange={(e) => setEditflightduration(e.target.value)}
                    />

                    <button onClick={() => setEdittoggle(false)}>
                        Cancel
                    </button>

                    <button onClick={update_flight_data}>
                        Update
                    </button>

                </div>

            )}

        </div>

    )

}

export default Admin_Flights_management