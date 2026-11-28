import React, { useState, useEffect } from 'react'

const Airport_Terminal = () => {

    const [terminaldata, setTerminaldata] = useState([])

    const [terminalname, setTerminalname] = useState('')
    const [terminaltype, setTerminaltype] = useState('')
    const [numberofgates, setNumberofgates] = useState('')
    const [capacity, setCapacity] = useState('')
    const [status, setStatus] = useState('')
    const [location, setLocation] = useState('')

    const [edittoggle, setEdittoggle] = useState(false)
    const [editterminalid, setEditterminalid] = useState(null)

    // Fetch terminal details

    function fetch_terminal_data() {
        fetch('https://indian-airport-operations-management.onrender.com/api/v1/terminal_data/')
            .then((resp) => resp.json())
            .then((data) => setTerminaldata(data))
            .catch((error) => console.log(error))
    }

    useEffect(() => {
        fetch_terminal_data()
    }, [])


    // Clear input fields

    function clear_terminal_fields() {
        setTerminalname('')
        setTerminaltype('')
        setNumberofgates('')
        setCapacity('')
        setStatus('')
        setLocation('')
    }


    // ADD TERMINAL

    function admin_adding_terminal() {

        fetch('https://indian-airport-operations-management.onrender.com/api/v1/terminal_data/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                terminal_name: terminalname,
                terminal_type: terminaltype,
                number_of_gates: numberofgates,
                capacity: capacity,
                status: status,
                location: location
            })
        })
        .then((resp) => {
            if (!resp.ok) {
                throw new Error('Unable to add terminal')
            }
            return resp.json()
        })
        .then((data) => {
            alert('Terminal Added Successfully')
            clear_terminal_fields()
            fetch_terminal_data()
        })
        .catch((error) => console.log(error))
    }


    // EDIT TERMINAL

    function admin_editing_terminal(terminal) {

        setEditterminalid(terminal.id)
        setTerminalname(terminal.terminal_name)
        setTerminaltype(terminal.terminal_type)
        setNumberofgates(terminal.number_of_gates)
        setCapacity(terminal.capacity)
        setStatus(terminal.status)
        setLocation(terminal.location)

        setEdittoggle(true)
    }


    // UPDATE TERMINAL

    function admin_updating_terminal() {

        fetch(`https://indian-airport-operations-management.onrender.com/api/v1/terminal_data/${editterminalid}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                terminal_name: terminalname,
                terminal_type: terminaltype,
                number_of_gates: numberofgates,
                capacity: capacity,
                status: status,
                location: location
            })
        })
        .then((resp) => {
            if (!resp.ok) {
                throw new Error('Unable to update terminal')
            }
            return resp.json()
        })
        .then((data) => {
            alert('Terminal Updated Successfully')

            clear_terminal_fields()
            setEdittoggle(false)
            setEditterminalid(null)

            fetch_terminal_data()
        })
        .catch((error) => console.log(error))
    }


    // DELETE TERMINAL

    function admin_deleting_terminal(id) {

        if (window.confirm('Are you sure you want to delete this terminal?')) {

            fetch(`https://indian-airport-operations-management.onrender.com/api/v1/terminal_data/${id}/`, {
                method: 'DELETE'
            })
            .then((resp) => {
                if (!resp.ok) {
                    throw new Error('Unable to delete terminal')
                }

                alert('Terminal Deleted Successfully')
                fetch_terminal_data()
            })
            .catch((error) => console.log(error))
        }
    }


    return (
        <div>

            <h2>Terminal Management</h2>


            {/* ADD TERMINAL INPUTS */}

            {!edittoggle && (
                <div className='admin_adding_terminal'>

                    <h3>Add Terminal</h3>

                    <input
                        type='text'
                        placeholder='Terminal Name'
                        value={terminalname}
                        onChange={(e) => setTerminalname(e.target.value)}
                    />

                    <input
                        type='text'
                        placeholder='Terminal Type'
                        value={terminaltype}
                        onChange={(e) => setTerminaltype(e.target.value)}
                    />

                    <input
                        type='number'
                        placeholder='Number of Gates'
                        value={numberofgates}
                        onChange={(e) => setNumberofgates(e.target.value)}
                    />

                    <input
                        type='number'
                        placeholder='Capacity'
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                    />

                    <input
                        type='text'
                        placeholder='Status'
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    />

                    <input
                        type='text'
                        placeholder='Location'
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <button onClick={admin_adding_terminal}>
                        Add Terminal
                    </button>

                </div>
            )}


            {/* EDIT TERMINAL INPUTS */}

            {edittoggle && (
                <div className='admin_editing_terminal'>

                    <h3>Edit Terminal</h3>

                    <input
                        type='text'
                        value={terminalname}
                        onChange={(e) => setTerminalname(e.target.value)}
                    />

                    <input
                        type='text'
                        value={terminaltype}
                        onChange={(e) => setTerminaltype(e.target.value)}
                    />

                    <input
                        type='number'
                        value={numberofgates}
                        onChange={(e) => setNumberofgates(e.target.value)}
                    />

                    <input
                        type='number'
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                    />

                    <input
                        type='text'
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    />

                    <input
                        type='text'
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <button onClick={() => {
                        clear_terminal_fields()
                        setEdittoggle(false)
                        setEditterminalid(null)
                    }}>
                        Clear
                    </button>

                    <button onClick={admin_updating_terminal}>
                        Update
                    </button>

                </div>
            )}


            {/* DISPLAY TERMINAL DETAILS */}

            <table>
                <thead>
                    <tr>
                        <th>Terminal Name</th>
                        <th>Terminal Type</th>
                        <th>Number of Gates</th>
                        <th>Capacity</th>
                        <th>Status</th>
                        <th>Location</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {terminaldata.map((item) => (

                        <tr key={item.id}>

                            <td>{item.terminal_name}</td>
                            <td>{item.terminal_type}</td>
                            <td>{item.number_of_gates}</td>
                            <td>{item.capacity}</td>
                            <td>{item.status}</td>
                            <td>{item.location}</td>

                            <td>
                                <button onClick={() => admin_editing_terminal(item)}>
                                    Edit
                                </button>

                                <button onClick={() => admin_deleting_terminal(item.id)}>
                                    Delete
                                </button>
                            </td>

                        </tr>

                    ))}

                </tbody>
            </table>

        </div>
    )
}

export default Airport_Terminal