import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [firstname,setFirstname]=useState('');
    const [lastname,setLastname]=useState('');
    const [registernumber,setRegisternumber]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [confirmpassword,setConfirmpassword]=useState('');
    const [phone,setPhone]=useState('');
    const [address,setAddress]=useState('');
    const [Message,setMessage]=useState('');

    const api=process.env.REACT_APP_URL
    console.log(api)

    const navigate=useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const data={
                firstname, lastname, registernumber, email,password, confirmpassword, phone, address
        }
        console.log(data)
        axios.post(`${api}data/`,data)
        .then((response)=>{
        setMessage(response.data.Message)

        })
        .catch((error)=>{
        setMessage(error.message)

        })

    }
    const handleLogin=()=>{
        navigate('\log')
    }
    

    return (
        <div className="login-container">
            <h1>Register Form</h1>
            
            <form className="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor='firstname'>First Name:</label>
                    <input 
                        type="text" 
                        placeholder='Enter First Name' 
                        id='firstname'
                        value={firstname}
                        onChange={(e) => setFirstname(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='lastname'>Last Name:</label>
                    <input 
                        type="text" 
                        placeholder='Enter Last Name' 
                        id='lastname'
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='registernumber'>Register Number:</label>
                    <input 
                        type="text" 
                        placeholder='Enter Register Number' 
                        id='registernumber'
                        value={registernumber}
                        onChange={(e) => setRegisternumber(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='email'>Email:</label>
                    <input 
                        type="email" 
                        placeholder='Enter Email' 
                        id='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='password'>Password:</label>
                    <input 
                        type="password" 
                        placeholder='Enter Password' 
                        id='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='confirmpassword'>Confirm Password:</label>
                    <input 
                        type="password" 
                        placeholder='Enter Confirm Password' 
                        id='confirmpassword'
                        value={confirmpassword}
                        onChange={(e) => setConfirmpassword(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='phone'>Phone Number:</label>
                    <input 
                        type="tel" 
                        placeholder='Enter Phone Number' 
                        id='phone'
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor='address'>Address:</label>
                    <input 
                        type="text" 
                        placeholder='Enter Address' 
                        id='address'
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="login-button">Register</button>
                {Message && <p>{Message}</p>}
            </form>
            <button onClick={handleLogin}>Login</button>  

        </div>
    );
};

export default Login;