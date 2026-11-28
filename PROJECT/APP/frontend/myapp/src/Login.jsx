import React from 'react'
import { useState } from 'react'
import './index.css'

const Login = () => {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleLogin() {

    const data = {
      username: username,
      password: password
    }

    fetch('https://indian-airport-operations-management.onrender.com/api/v1/login/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {

      if (result.message === 'Login successful') {
        alert('Login successful')
        
        // Redirect after successful login
        window.location.href = '/';
      }
      else {
        alert(result.message)
      }

    })
    .catch(error => console.log(error))
  }

  return (
    <div>
      <div className='login_form'>
        <form>

          <h2>Login</h2>

          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="button" onClick={handleLogin}>
            Login
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login