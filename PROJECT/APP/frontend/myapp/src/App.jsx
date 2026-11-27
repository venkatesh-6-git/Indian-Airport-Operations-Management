import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Display_Flights from './Display_Flights';
import Passenger_Details from './Passenger_Details';
import Passenger_Seats from './Passenger_Seats';
import My_Booking from './My_Booking';
import Home from './Home';
import Explore_Flights from './Explore_Flights';
import Admin_Flights_management from './Admin_Flights_management';
import Passenger_portal from './Passenger_portal';
import Admin_Portal from './Admin_Portal';
import Flight_Status from './Flight_Status';
import Admin_Passenger_management from './Admin_Passenger_management';
import Admin_staff from './Admin_staff';
import Airport_Parking from './Airport_Parking';
import Runway_Management from './Runway_Management';
import Airport_Terminal from './Airport_Terminal';
import Booking_Success from './Success';
import Admin_Restaurants_Management from './Restaurant';
import Passenger_Luggage from './Passenger_Luggage';
import My_Lugguage from './My_Lugguage';
import Admin_Luggage_management from './Admin_Luggage_management';
import Navbar from './Navbar';
import Footer from './Footer';
import Login from './Login';
import Registeration from './Registeration';



const App =()=>{
    return(
        <BrowserRouter>
        <Navbar/>
        <Routes>
            {/* passenger portal navigations */}
            <Route path='/' element={<Home/>}/>
            <Route path='/home' element={<Home/>}/>
            <Route path='/explore_flights' element={<Explore_Flights/>}/>
            <Route path='/display_flights'  element={<Display_Flights/>}/>
            <Route path='/passenger_details' element={<Passenger_Details/>}/>
            <Route path='/passenger_seats' element={<Passenger_Seats/>}/>
            <Route path='/my_booking' element={<My_Booking/>}/>
            <Route path='/passenger_portal' element={<Passenger_portal/>}/>
            <Route path='/flight_status' element={<Flight_Status/>}/>
            <Route path='/booking_success' element={<Booking_Success/>}/>
            <Route path='/passenger_luggage' element={<Passenger_Luggage/>}/>
            <Route path='/my_luggage' element={<My_Lugguage/>}/>
            <Route path='/registeration' element={<Registeration/>}/>
            <Route path='/login' element={<Login/>}/>


            {/* admin portal navigations  */}
            <Route path='/admin_portal' element={<Admin_Portal/>}/>
            <Route path='/admin_flights_management' element={<Admin_Flights_management/>}/>
            <Route path='/admin_passengers_management' element={<Admin_Passenger_management/>}/>
            <Route path='/admin_staff' element={<Admin_staff/>}/>
            <Route path='/airport_parking' element={<Airport_Parking/>}/>
            <Route path='/runway_management' element={<Runway_Management/>}/>
            <Route path='/airport_terminal' element={<Airport_Terminal/>}/>
            <Route path='/admin_restaurant_management' element={<Admin_Restaurants_Management/>}/>
            <Route path='/admin_luggage_management'  element={<Admin_Luggage_management/>}/>
            
        </Routes>
        <Footer/>
        </BrowserRouter>
    )
}
export default App