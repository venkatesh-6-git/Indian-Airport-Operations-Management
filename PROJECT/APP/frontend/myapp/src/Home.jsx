import React from 'react'
import Passenger_portal from './Passenger_portal';
// import airportimage from './media/airport.png';
import airimage from './media/air.png'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate();

  return (
    <div>
      <div className='home_container' style={{backgroundImage: `url(${airimage})`}}>

        <div className='passanger_admin_container'>

          <div className='passenger_portal'>
            <h1>Passenger Portal</h1>

            <ul>
              <li>Explore Available Flights</li>
              <li>Search and Book Flights</li>
              <li>View My Bookings</li>
              <li>Check Flight Status</li>
              <li>Manage My Tickets</li>
              <li>Select Seats</li>
              <li>Add Luggage / Baggage</li>
              <li>View My Luggage</li>
              <li>View Boarding Pass</li>
              <li>Manage My Profile</li>
            </ul>

            <button onClick={() => { navigate('/passenger_portal') }}>
              click
            </button>
          </div>

          <div className='admin_portal'>
            <h1>Admin Portal</h1>

            <ul>
              <li>Manage Flights</li>
              <li>Manage Passenger Details</li>
              <li>Manage Flight Bookings</li>
              <li>Manage Passenger Tickets</li>
              <li>Manage Passenger Luggage</li>
              <li>Manage Airport Staff</li>
              <li>Manage Airport Terminals</li>
              <li>Manage Airport Gates</li>
              <li>Manage Restaurants</li>
              <li>Manage Food Services</li>
              <li>Manage Flight Schedules</li>
              <li>Monitor Flight Status</li>
              <li>Manage Airport Operations</li>
              <li>View Booking Records</li>
              <li>Manage Airport Information</li>
            </ul>

            <button onClick={() => { navigate('/admin_portal') }}>
              click
            </button>
          </div>

        </div>
      </div>

      {/* Popular Destinations */}

    

      {/* extra content  */}
      {/* WHY CHOOSE SKYPORT */}

<div className="why_skyport">

    <h2>Why Choose SkyPort?</h2>

    <p className="section_subtitle">
        Making your airport experience smarter, easier, and more comfortable.
    </p>

    <div className="why_cards">

        <div className="why_card">
            <div className="why_icon">✈️</div>
            <h3>Easy Flight Booking</h3>
            <p>Discover available flights and book your journey with ease and convenience.</p>
        </div>

        <div className="why_card">
            <div className="why_icon">📡</div>
            <h3>Flight Updates</h3>
            <p>Stay informed about flight schedules and flight status information.</p>
        </div>

        <div className="why_card">
            <div className="why_icon">🧳</div>
            <h3>Smart Baggage Services</h3>
            <p>Manage your luggage details and baggage information conveniently.</p>
        </div>

        <div className="why_card">
            <div className="why_icon">🏢</div>
            <h3>Seamless Airport Experience</h3>
            <p>Access essential passenger and airport services from one platform.</p>
        </div>

    </div>
</div>


{/* AIRPORT SERVICES */}

<div className="airport_services">

    <h2>Explore Our Airport Services</h2>

    <p className="section_subtitle">
        Everything You Need for a Comfortable Journey
    </p>

    <div className="service_cards">

        <div className="service_card">✈️ <h3>Flight Reservations</h3></div>
        <div className="service_card">🎫 <h3>Online Ticket Booking</h3></div>
        <div className="service_card">👥 <h3>Passenger Management</h3></div>
        <div className="service_card">💺 <h3>Seat Selection</h3></div>
        <div className="service_card">🧳 <h3>Baggage Management</h3></div>
        <div className="service_card">📡 <h3>Flight Status Tracking</h3></div>
        <div className="service_card">🅿️ <h3>Airport Parking</h3></div>
        <div className="service_card">🏢 <h3>Terminal Management</h3></div>
        <div className="service_card">👨‍✈️ <h3>Airport Staff Management</h3></div>
        <div className="service_card">🍽️ <h3>Restaurant Services</h3></div>

    </div>
</div>


{/* TRAVEL BEYOND BOUNDARIES */}

<div className="travel_section">

    <div className="travel_content">

        <h2>Travel Beyond Boundaries</h2>

        <p>
            From exciting destinations to unforgettable experiences,
            make every journey special. Your next adventure is just
            one flight away!
        </p>

        <button onClick={() => navigate('/explore_flights')}>
            Discover Destinations
        </button>

    </div>

</div>


{/* FINAL CALL TO ACTION */}

<div className="final_section">

    <h2>Ready for Takeoff?</h2>

    <p>
        Discover your next destination, book your flight,
        and let your journey begin with SkyPort.
    </p>

    <button onClick={() => navigate('/display_flights')}>
        Start Your Journey
    </button>

    <h3>Your Journey. Our Priority.</h3>

</div>
  <div className="popular_destinations">

        <h2>Explore Popular Indian Destinations</h2>

        <p>Discover exciting destinations across India with our airport flights.</p>

        <div className="destination_cards">

          <div className="destination_card">
            <h3>Hyderabad</h3>
            <span>HYD</span>
            <p>City of Pearls</p>
          </div>

          <div className="destination_card">
            <h3>Visakhapatnam</h3>
            <span>VTZ</span>
            <p>Coastal Gateway</p>
          </div>

          <div className="destination_card">
            <h3>Mumbai</h3>
            <span>BOM</span>
            <p>City of Dreams</p>
          </div>

          <div className="destination_card">
            <h3>Pune</h3>
            <span>PNQ</span>
            <p>Cultural Hub</p>
          </div>

          <div className="destination_card">
            <h3>Chennai</h3>
            <span>MAA</span>
            <p>Gateway to South</p>
          </div>

          <div className="destination_card">
            <h3>Bengaluru</h3>
            <span>BLR</span>
            <p>Tech Capital</p>
          </div>

          <div className="destination_card">
            <h3>Ahmedabad</h3>
            <span>AMD</span>
            <p>Heritage City</p>
          </div>

          <div className="destination_card">
            <h3>Delhi</h3>
            <span>DEL</span>
            <p>Capital City</p>
          </div>

          <div className="destination_card">
            <h3>Noida</h3>
            <span>DXN</span>
            <p>Jewar Gateway</p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Home