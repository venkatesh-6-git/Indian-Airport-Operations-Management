import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Plane,
    Users,
    Luggage,
    UserCog,
    ParkingSquare,
    PlaneTakeoff,
    Building2,
    Utensils
} from 'lucide-react'

const Admin_Portal = () => {

    const navigate = useNavigate()

    return (
        <div>
        
            {/* <button onClick={()=>navigate('/home')}>back to home</button>  */}
            <div className='admin_portal_container'>

                <div className='admin_portal_card'>
                    <Plane size={40} />
                    <h1>Flight Management</h1>
                    <p>Add Flights</p>
                    <p>View Flights</p>
                    <p>Edit Flights</p>
                    <p>Delete Flights</p>
                    <p>Search Flights</p>
                    <p>Manage Flight Details</p>
                    <button onClick={() => navigate('/admin_flights_management')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <Users size={40} />
                    <h1>Passenger Management</h1>
                    <p>Add Passengers</p>
                    <p>View Passengers</p>
                    <p>Edit Passenger Details</p>
                    <p>Delete Passengers</p>
                    <p>Search Passengers</p>
                    <p>Manage Passenger Records</p>
                    <button onClick={() => navigate('/admin_passengers_management')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <Luggage size={40} />
                    <h1>Luggage Management</h1>
                    <p>Add Luggage Details</p>
                    <p>View Luggage Records</p>
                    <p>Update Luggage Details</p>
                    <p>Delete Luggage Records</p>
                    <p>Search Luggage</p>
                    <p>Track Luggage Status</p>
                    <button onClick={() => navigate('/admin_luggage_management')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <UserCog size={40} />
                    <h1>Airport Staff</h1>
                    <p>Add Staff Members</p>
                    <p>View Staff Details</p>
                    <p>Edit Staff Details</p>
                    <p>Delete Staff Records</p>
                    <p>Search Staff</p>
                    <p>Manage Staff Assignments</p>
                    <button onClick={() => navigate('/admin_staff')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <ParkingSquare size={40} />
                    <h1>Airport Parking</h1>
                    <p>Add Parking Slots</p>
                    <p>View Parking Slots</p>
                    <p>Edit Parking Details</p>
                    <p>Delete Parking Slots</p>
                    <p>Search Parking Slots</p>
                    <p>Manage Parking Availability</p>
                    <button onClick={() => navigate('/airport_parking')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <PlaneTakeoff size={40} />
                    <h1>Runway Mangement</h1>
                    <p>Add Runways</p>
                    <p>View Runway Details</p>
                    <p>Edit Runway Details</p>
                    <p>Delete Runways</p>
                    <p>Search Runways</p>
                    <p>Manage Runway Status</p>
                    <button onClick={() => navigate('/runway_management')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <Building2 size={40} />
                    <h1>Terminal Mangement</h1>
                    <p>Add Terminals</p>
                    <p>View Terminal Details</p>
                    <p>Edit Terminal Details</p>
                    <p>Delete Terminals</p>
                    <p>Search Terminals</p>
                    <p>Manage Terminal Gates</p>
                    <button onClick={() => navigate('/airport_terminal')}>Click Here</button>
                </div>

                <div className='admin_portal_card'>
                    <Utensils size={40} />
                    <h1>Restaurant Management</h1>
                    <p>Add Restaurants</p>
                    <p>View Restaurant Details</p>
                    <p>Edit Restaurant Details</p>
                    <p>Delete Restaurants</p>
                    <p>Search Restaurants</p>
                    <p>Manage Restaurant Menus</p>
                    <button onClick={() => navigate('/admin_restaurant_management')}>Click Here</button>
                </div>

            </div>
        </div>
    )
}

export default Admin_Portal