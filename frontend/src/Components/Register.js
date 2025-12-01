import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [Message, setMessage] = useState('');
  const navigate=useNavigate();
  const api = process.env.REACT_APP_URL
  console.log(api)

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      email,
      password
    }
    console.log(data)
    axios.post(`${api}loginpage/`, data)
      .then((response) => {
        const msg=response.data.Message
        console.log(msg)
        if(msg==="Login Successful"){
          navigate('/home', {state: {email}})
        }else{       
           setMessage(response.data.Message)
}

      })
      .catch((error) => {
        setMessage(error.message)
      })
  }

  return (
    <div className="login-container">
      <h1>Login</h1>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            placeholder="Enter Email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="login-button">Login</button>
        {Message && <p>{Message}</p>}
      </form>
    </div>
  )
}

export default Register