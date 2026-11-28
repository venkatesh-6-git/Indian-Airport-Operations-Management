import React, { useState, useEffect } from 'react';

const Admin_Luggage_management = () => {

    const [luggage, setLuggage] = useState([]);

    const [searchName, setSearchName] = useState('');
    const [searchBooking, setSearchBooking] = useState('');

    const [editId, setEditId] = useState(null);

    const [luggageType, setLuggageType] = useState('');
    const [numberOfBags, setNumberOfBags] = useState('');
    const [totalWeight, setTotalWeight] = useState('');

    const API = 'https://indian-airport-operations-management.onrender.com/api/v1/admin_luggage/';


    // DISPLAY ALL LUGGAGE

    function getting_luggage_data() {

        fetch(API)
        .then((r) => r.json())
        .then((data) => setLuggage(data))
        .catch((error) => console.log(error));

    }


    useEffect(() => {
        getting_luggage_data();
    }, []);


    // SEARCH LUGGAGE

    function search_luggage() {

        const params = new URLSearchParams();

        if (searchName) {
            params.append('name', searchName);
        }

        if (searchBooking) {
            params.append('booking_id', searchBooking);
        }

        fetch(API + '?' + params.toString())
        .then((r) => r.json())
        .then((data) => setLuggage(data))
        .catch((error) => console.log(error));

    }


    // RESET SEARCH

    function reset_search() {

        setSearchName('');
        setSearchBooking('');

        getting_luggage_data();

    }


    // EDIT BUTTON

    function edit_luggage(item) {

        setEditId(item.id);

        setLuggageType(item.luggage_type);
        setNumberOfBags(item.number_of_bags);
        setTotalWeight(item.total_weight);

    }


    // UPDATE LUGGAGE

    function update_luggage(id) {

        fetch(API + id + '/', {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({

                luggage_type: luggageType,
                number_of_bags: numberOfBags,
                total_weight: totalWeight

            })

        })

        .then((r) => {

            if (!r.ok) {
                throw new Error('Unable to update luggage');
            }

            return r.json();

        })

        .then((data) => {

            alert('Luggage updated successfully');

            setEditId(null);

            getting_luggage_data();

        })

        .catch((error) => console.log(error));

    }


    // DELETE LUGGAGE

    function delete_luggage(id) {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this luggage?'
        );

        if (!confirmDelete) {
            return;
        }

        fetch(API + id + '/', {

            method: 'DELETE'

        })

        .then((r) => {

            if (!r.ok) {
                throw new Error('Unable to delete luggage');
            }

            return r.json();

        })

        .then((data) => {

            alert('Luggage deleted successfully');

            getting_luggage_data();

        })

        .catch((error) => console.log(error));

    }


    return (

        <div className="admin_luggage_management">

            <h2>Admin Luggage Management</h2>
            <h1>Total Luggages :{luggage.length}</h1>


            {/* SEARCH SECTION */}
{/* 
            <div className="luggage_search">

                <input
                    type="text"
                    placeholder="Search Passenger Name"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Search Booking ID"
                    value={searchBooking}
                    onChange={(e) => setSearchBooking(e.target.value)}
                />

                <button onClick={search_luggage}>
                    Search
                </button>

                <button onClick={reset_search}>
                    Reset
                </button>

            </div> */}


            {/* LUGGAGE DETAILS TABLE */}

            <table border="1" cellPadding="10">

                <thead>

                    <tr>
                        <th>Booking ID</th>
                        <th>Passenger Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Seat</th>
                        <th>Luggage Type</th>
                        <th>Number of Bags</th>
                        <th>Total Weight</th>
                        <th>Actions</th>
                    </tr>

                </thead>


                <tbody>

                    {luggage.map((item) => (

                        <tr key={item.id}>

                            <td>
                                {item.passenger.booking_id}
                            </td>

                            <td>
                                {item.passenger.name}
                            </td>

                            <td>
                                {item.passenger.email}
                            </td>

                            <td>
                                {item.passenger.age}
                            </td>

                            <td>
                                {item.passenger.seat}
                            </td>


                            {/* LUGGAGE TYPE */}

                            <td>

                                {editId === item.id ?

                                    <input
                                        value={luggageType}
                                        onChange={(e) =>
                                            setLuggageType(e.target.value)
                                        }
                                    />

                                    :

                                    item.luggage_type

                                }

                            </td>


                            {/* NUMBER OF BAGS */}

                            <td>

                                {editId === item.id ?

                                    <input
                                        type="number"
                                        value={numberOfBags}
                                        onChange={(e) =>
                                            setNumberOfBags(e.target.value)
                                        }
                                    />

                                    :

                                    item.number_of_bags

                                }

                            </td>


                            {/* TOTAL WEIGHT */}

                            <td>

                                {editId === item.id ?

                                    <input
                                        type="number"
                                        value={totalWeight}
                                        onChange={(e) =>
                                            setTotalWeight(e.target.value)
                                        }
                                    />

                                    :

                                    item.total_weight

                                }

                            </td>


                            {/* ACTIONS */}

                            <td>

                                {editId === item.id ?

                                    <>

                                        <button
                                            onClick={() =>
                                                update_luggage(item.id)
                                            }
                                        >
                                            Save
                                        </button>

                                        <button
                                            onClick={() => setEditId(null)}
                                        >
                                            Cancel
                                        </button>

                                    </>

                                    :

                                    <>

                                        <button
                                            onClick={() =>
                                                edit_luggage(item)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                delete_luggage(item.id)
                                            }
                                        >
                                            Delete
                                        </button>

                                    </>

                                }

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

};

export default Admin_Luggage_management;