import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from 'axios';
export default function Register() {

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const [userdata,setUser]=useState({"username":"","password":""})

    
  const handle=(e)=>{

       setUser({...userdata,[e.target.name]:e.target.value})
      
        

  }

  const sendData=(e)=>{
    e.preventDefault();
    const res = axios.post('http://127.0.0.1:8000/register/',userdata)
    res.then((response)=>{
      console.log(response.data);
       alert('Registered....')
      
    }).catch((e)=>{
      console.log('data is not updated',e);
      
    })
    
  }

  return (

    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg,#00c9ff,#92fe9d,#ff6a00)"
      }}
    >

      <div
        className="card shadow-lg p-4"
        style={{ width: "400px", borderRadius: "15px" }}
        data-aos="fade-up"
      >

        <h3 className="text-center mb-4 fw-bold text-success">
          Register
        </h3>

        <form onSubmit={sendData}>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Username
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username" name="username" value={userdata.username} onChange={handle}
            />
          </div>

         

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password" name="password" value={userdata.password} onChange={handle}
            />
          </div>

          <button
            className="btn w-100 text-white"
            style={{
              background: "linear-gradient(45deg,#00c9ff,#92fe9d)",
              border: "none"
            }}
           type="submit"
          >
            Register
          </button>

        </form>

        <p className="text-center mt-3 text-muted">
          Create your account 🚀
        </p>

      </div>
    
    </div>
  )
}