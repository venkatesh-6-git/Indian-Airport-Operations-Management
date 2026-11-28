import React from 'react'
import { useState } from 'react'
import './index.css'
import { useNavigate } from 'react-router-dom';


const Registeration = () => {

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate=useNavigate()

  function handleRegister() {

    const data = {
      username: username,
      email: email,
      password: password
    }

    fetch('https://indian-airport-operations-management.onrender.com/api/v1/register/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
      alert(result.message)
      navigate('/login')

    })
    .catch(error => console.log(error))
  }

  return (
    <div>
      <div className='register_form'>
        <form>

          <h2>User Name</h2>
          <input type="text" id="username" name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <h2>Email</h2>
          <input type="email" id="email" name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h2>Password</h2>
          <input type="password" id="password" name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="button" onClick={handleRegister}>
            Register
          </button>

        </form>
      </div>
    </div>
  )
}

export default Registeration;