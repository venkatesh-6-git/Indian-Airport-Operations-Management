import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css'
function AirportParking() {

    const [parkingdata, setParkingdata] = useState([]);
    const [searchvehicle, setSearchvehicle] = useState('');
    const navigate=useNavigate()

    useEffect(() => {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/airport_parking/')
            .then((response) => response.json())
            .then((data) => {
                setParkingdata(data);
            })
            .catch((error) => {
                console.log("Error fetching parking data:", error);
            });
    }, []);



    function search_airport_vehicle() {
    fetch('https://indian-airport-operations-management.onrender.com/api/v1/search_airport_vehicle/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            vehicle_number: searchvehicle
        })
    })
    .then((response) => response.json())
    .then((data) => {
        setParkingdata(data);
    })
    .catch((error) => {
        console.log(error);
    });
}




function show_all_vehicles() {
    setSearchvehicle('');

    fetch('https://indian-airport-operations-management.onrender.com/api/v1/airport_parking/')
        .then((response) => response.json())
        .then((data) => {
            setParkingdata(data);
        })
        .catch((error) => {
            console.log(error);
        });
}


function delete_airport_vehicle(id) {

    fetch( `https://indian-airport-operations-management.onrender.com/api/v1/delete_airport_vehicle/${id}/`, {
        method: 'DELETE'
    })
    .then((response) => {
        if (!response.ok) {
            throw new Error('Vehicle deletion failed');
        }
        return response.json();
    })
    .then((data) => {
        alert(data.msg);

        setParkingdata((previousdata) =>
            previousdata.filter((item) => item.id !== id)
        );
    })
    .catch((error) => {
        console.log("Delete Error:", error);
    });
}


    return (
      
        
        <div>
             




            <div className='parking_info_container'>
                 <div className='parking_info_card'>
                    <h1>Total Slots 250</h1>
                </div>
                 <div className='parking_info_card'>
                    <h1>Slots Left 100</h1>
                </div>
                <div className='parking_info_card'>
                    <h1>Total Vehicals 150</h1>
                </div>
                 <div className='parking_info_card'>
                    <h1>Two Wheelers 50</h1>
                </div>
                 <div className='parking_info_card'>
                    <h1>Four Wheelers 50</h1>
                </div>
            </div>



            <div className='aiport_parkin_search_bar'>
        <input type="text" placeholder="Search vehicle number" value={searchvehicle} onChange={(e) => setSearchvehicle(e.target.value)}/>
        <button onClick={search_airport_vehicle} className='airport_parking_search_button'> Search</button>
        </div>





<button onClick={show_all_vehicles} className='aiport_parking_show_all'>
    Show All Vehicles
</button>






            <h2>Airport Parking Details</h2>

            <table border="1" cellPadding="10" className='airport_parking_continer'>
                <thead>
                    <tr>
                        <th>Parking ID</th>
                        <th>Vehicle Number</th>
                        <th>Vehicle Type</th>
                        <th>Owner</th>
                        <th>Slot</th>
                        <th>Duration</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {parkingdata.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.vehicle_number}</td>
                            <td>{item.vehicle_type}</td>
                            <td>{item.owner}</td>
                            <td>{item.slot}</td>
                            <td>{item.duration}</td>
                            <td><button onClick={()=>delete_airport_vehicle(item.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AirportParking;