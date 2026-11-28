import './index.css';
import { useNavigate } from 'react-router-dom';
import 'react-datepicker/dist/react-datepicker.css';
import { useState,useEffect } from 'react';

const Display_Flights = () => {

    const [flights, setFlights] = useState([]);
    const navigate = useNavigate();

    // Filtering states
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const [minprice, setMinprice] = useState('');
    const [maxprice, setMaxprice] = useState('');

    // Fetch all flights
    function fetching_flights() {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/flights/')
            .then((response) => response.json())
            .then((data) => setFlights(data.data))
            .catch((error) => console.log(error));
    }

    useEffect(() => {
        fetching_flights();
    }, []);

    // Normal flight search
    function normal_search() {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/search/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source: source,
                destination: destination,
                date: date
            })
        })
            .then((resp) => resp.json())
            .then((data) => setFlights(data))
            .catch((error) => console.log(error));
    }

    // Price-based flight search
    function price_search() {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/search/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                source: source,
                destination: destination,
                date: date,
                minprice: minprice,
                maxprice: maxprice
            })
        })
            .then((resp) => resp.json())
            .then((data) => setFlights(data))
            .catch((error) => console.log(error));
    }

    // Handle search
    function handle_search() {
        if (source === '') {
            alert('Please Enter Source');
        }
        else if (destination === '') {
            alert('Please Enter Destination');
        }
        else if (date === '') {
            alert('Please Select Travel Date');
        }
        else if (minprice === '' && maxprice === '') {
            normal_search();
        }
        else {
            price_search();
        }
    }

    // Direct booking
    function direct_book_now(flight_id) {
        if (source === '') {
            alert('Please select source');
        }
        else if (destination === '') {
            alert('Please select destination');
        }
        else if (date === '') {
            alert('Please select date');
        }
        else {
            navigate('/passenger_details', {
                state: {
                    id: flight_id,
                    date: date
                }
            });
        }
    }

    return (
        <div className="display_flights_page">

            {/* Flight filtering section */}

            <div className="filtering">

                <h1>From</h1>

                <input
                    type="text"
                    list="source"
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="from"
                    placeholder="Enter Your Source"
                    autoComplete="off"
                />

                <datalist id="source">
                    <option value="Visakhapatnam" />
                    <option value="Hyderabad" />
                    <option value="Bengaluru" />
                    <option value="Chennai" />
                    <option value="Mumbai" />
                    <option value="Goa" />
                    <option value="Pune" />
                    <option value="Delhi" />
                    <option value="Kolkata" />
                    <option value="Ahmedabad" />
                </datalist>

                <h1>To</h1>

                <input
                    type="text"
                    list="destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="to"
                    placeholder="Enter Your Destination"
                    autoComplete="off"
                />

                <datalist id="destination">
                    <option value="Visakhapatnam" />
                    <option value="Hyderabad" />
                    <option value="Bengaluru" />
                    <option value="Chennai" />
                    <option value="Mumbai" />
                    <option value="Goa" />
                    <option value="Pune" />
                    <option value="Delhi" />
                    <option value="Kolkata" />
                    <option value="Ahmedabad" />
                </datalist>

                <h2 className="display_travel_datename">
                    Travel Date
                </h2>

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="display_travel_date"
                />

                <h2 className="fbp">Filter by Price</h2>

                {/* Min Price Dropdown */}
                <select
                    value={minprice}
                    onChange={(e) => setMinprice(e.target.value)}
                    className="mini"
                >
                    <option value="">₹min-price</option>
                    <option value="3000">3000</option>
                    <option value="3500">3500</option>
                    <option value="4000">4000</option>
                    <option value="4500">4500</option>
                    <option value="5000">5000</option>
                    <option value="5500">5500</option>
                    <option value="6000">6000</option>
                </select>

                {/* Max Price Dropdown */}
                <select
                    value={maxprice}
                    onChange={(e) => setMaxprice(e.target.value)}
                    className="maxi"
                >
                    <option value="">₹max-price</option>
                    <option value="3000">3000</option>
                    <option value="3500">3500</option>
                    <option value="4000">4000</option>
                    <option value="4500">4500</option>
                    <option value="5000">5000</option>
                    <option value="5500">5500</option>
                    <option value="6000">6000</option>
                </select>

                <button
                    className="search_flights"
                    onClick={handle_search}
                >
                    Search Flights
                </button>

            </div>

            {/* Flights display */}

            <div className="flights_container">

                {flights.map((flight) => (

                    <div key={flight.id} className="flights_card">

                        <div className="ticket_display_header">
                            <h2>{flight.airline}</h2>
                            <h3>{flight.flight_number}</h3>
                        </div>

                        <div className="ticket_display_source">
                            <h4>{flight.source}</h4>
                            <h2>----</h2>
                            <h2>✈️</h2>
                            <h2>----</h2>
                            <h4>{flight.destination}</h4>
                        </div>

                        <div className="ticket_display_time">
                            <h4>🕛 {flight.departure_time}</h4>
                            <h4>⏳ {flight.duration}</h4>
                            <h4>🕛 {flight.arrival_time}</h4>
                        </div>

                        <div className="ticket_price">
                            <h3>₹{flight.price}</h3>

                            <button
                                className="book_now"
                                onClick={() => direct_book_now(flight.id)}
                            >
                                Book Now
                            </button>
                        </div>

                    </div>

                ))}

            </div>

            <button onClick={() => navigate('/passenger_portal')}>
                Back
            </button>

        </div>
    );
};

export default Display_Flights;