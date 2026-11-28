
import React, { useState, useEffect } from 'react'
import './index.css'


const Admin_Restaurants_Management = () => {

    const [restaurants, setRestaurants] = useState([])

    const [restaurant, setRestaurant] = useState({
        restaurant_name: '',
        location: '',
        cuisine_type: '',
        food_category: '',
        menu_items: '',
        price: '',
        opening_time: '',
        closing_time: '',
        contact_number: '',
        status: 'Open',
        availability: 'Available'
    })

    const [editId, setEditId] = useState(null)

    const api_url = 'https://indian-airport-operations-management.onrender.com/api/v1/airport_restaurants/'

    // DISPLAY RESTAURANTS

    function displaying_restaurants() {

        fetch(api_url)
        .then((response) => response.json())
        .then((data) => setRestaurants(data))
        .catch((error) => console.log(error))

    }

    useEffect(() => {
        displaying_restaurants()
    }, [])


    // FORM INPUT HANDLING

    function handleChange(e) {

        setRestaurant({
            ...restaurant,
            [e.target.name]: e.target.value
        })

    }


    // ADD RESTAURANT

    function add_restaurant(e) {

        e.preventDefault()

        fetch(api_url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(restaurant)
        })
        .then((response) => response.json())
        .then((data) => {

            console.log(data)

            setRestaurant({
                restaurant_name: '',
                location: '',
                cuisine_type: '',
                food_category: '',
                menu_items: '',
                price: '',
                opening_time: '',
                closing_time: '',
                contact_number: '',
                status: 'Open',
                availability: 'Available'
            })

            displaying_restaurants()

        })
        .catch((error) => console.log(error))

    }


    // EDIT RESTAURANT

    function edit_restaurant(data) {

        setEditId(data.id)

        setRestaurant({
            restaurant_name: data.restaurant_name,
            location: data.location,
            cuisine_type: data.cuisine_type,
            food_category: data.food_category,
            menu_items: data.menu_items,
            price: data.price,
            opening_time: data.opening_time,
            closing_time: data.closing_time,
            contact_number: data.contact_number,
            status: data.status,
            availability: data.availability
        })

    }


    // UPDATE RESTAURANT

    function update_restaurant(e) {

        e.preventDefault()

        fetch(`${api_url}${editId}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(restaurant)
        })
        .then((response) => response.json())
        .then((data) => {

            console.log(data)

            setEditId(null)

            setRestaurant({
                restaurant_name: '',
                location: '',
                cuisine_type: '',
                food_category: '',
                menu_items: '',
                price: '',
                opening_time: '',
                closing_time: '',
                contact_number: '',
                status: 'Open',
                availability: 'Available'
            })

            displaying_restaurants()

        })
        .catch((error) => console.log(error))

    }


    // DELETE RESTAURANT

    function delete_restaurant(id) {

        fetch(`${api_url}${id}/`, {
            method: 'DELETE'
        })
        .then((response) => {

            if (response.ok) {
                displaying_restaurants()
            }

        })
        .catch((error) => console.log(error))

    }


    return (

        <div className='restaurant_management_container'>

            <h2>Airport Restaurant Management</h2>

            {/* ADD AND EDIT FORM */}

            <form onSubmit={editId ? update_restaurant : add_restaurant} className='add_edit_form'>

                <input
                    type='text'
                    name='restaurant_name'
                    placeholder='Restaurant Name'
                    value={restaurant.restaurant_name}
                    onChange={handleChange}
                    required
                />

                <input
                    type='text'
                    name='location'
                    placeholder='Location / Terminal'
                    value={restaurant.location}
                    onChange={handleChange}
                    required
                />

                <input
                    type='text'
                    name='cuisine_type'
                    placeholder='Cuisine Type'
                    value={restaurant.cuisine_type}
                    onChange={handleChange}
                    required
                />

                <input
                    type='text'
                    name='food_category'
                    placeholder='Food Category'
                    value={restaurant.food_category}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name='menu_items'
                    placeholder='Menu Items'
                    value={restaurant.menu_items}
                    onChange={handleChange}
                    required
                />

                <input
                    type='number'
                    name='price'
                    placeholder='Price'
                    value={restaurant.price}
                    onChange={handleChange}
                    required
                />

                <label>Opening Time</label>
                <input
                    type='time'
                    name='opening_time'
                    value={restaurant.opening_time}
                    onChange={handleChange}
                    required
                />

                <label>Closing Time</label>
                <input
                    type='time'
                    name='closing_time'
                    value={restaurant.closing_time}
                    onChange={handleChange}
                    required
                />

                <input
                    type='text'
                    name='contact_number'
                    placeholder='Contact Number'
                    value={restaurant.contact_number}
                    onChange={handleChange}
                    required
                />

                <select
                    name='status'
                    value={restaurant.status}
                    onChange={handleChange}
                >
                    <option value='Open'>Open</option>
                    <option value='Closed'>Closed</option>
                </select>

                <select
                    name='availability'
                    value={restaurant.availability}
                    onChange={handleChange}
                >
                    <option value='Available'>Available</option>
                    <option value='Unavailable'>Unavailable</option>
                </select>

                <button type='submit'>
                    {editId ? 'Update Restaurant' : 'Add Restaurant'}
                </button>

            </form>


            {/* DISPLAY RESTAURANTS */}

            <div className='restaurant_list'>

                {
                    restaurants.map((r) => (

                        <div className='restaurant_card' key={r.id}>

                            <p>Restaurant Name: {r.restaurant_name}</p>
                            <p>Location: {r.location}</p>
                            <p>Cuisine: {r.cuisine_type}</p>
                            <p>Food Category: {r.food_category}</p>
                            <p>Menu Items: {r.menu_items}</p>
                            <p>Price: {r.price}</p>
                            <p>Opening Time: {r.opening_time}</p>
                            <p>Closing Time: {r.closing_time}</p>
                            <p>Contact: {r.contact_number}</p>
                            <p>Status: {r.status}</p>
                            <p>Availability: {r.availability}</p>

                            <button onClick={() => edit_restaurant(r)}>
                                Edit
                            </button>

                            <button onClick={() => delete_restaurant(r.id)}>
                                Delete
                            </button>

                        </div>

                    ))
                }

            </div>

        </div>

    )

}

export default Admin_Restaurants_Management
