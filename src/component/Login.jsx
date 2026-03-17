import React, { useEffect,useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Login() {

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);


   const navg=useNavigate()
   const [userdata,setUser]=useState({"username":"","password":""})
 
   const setdata=(e)=>
   {

       setUser({...userdata,[e.target.name]:e.target.value})
   }



     const sendUser=(e)=>{
      e.preventDefault();

        axios.post('http://127.0.0.1:8000/login/',userdata).then((res)=>{
          console.log(res.data);
          localStorage.setItem('user_token',res.data.user_token)
          navg('/home')
          
          
          
        }).catch((e)=>{

          console.log(e);
          
        })
        
  }


  return (

    <div className="login-bg d-flex justify-content-center align-items-center">

      <div className="login-card shadow-lg" data-aos="zoom-in">

        <h3 className="text-center mb-4 fw-bold text-white">
          Employee Login
        </h3>

        <form onSubmit={sendUser}>

          <div className="mb-3">
            <label className="form-label text-white">
              Username
            </label>
            <input
              type="text"
              className="form-control modern-input"
              placeholder="Enter username" name="username" value={userdata.username} onChange={setdata}
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-white">
              Password
            </label>
            <input
              type="password"
              className="form-control modern-input"
              placeholder="Enter password" name="password" value={userdata.password} onChange={setdata}
            />
          </div>

          <button className="btn login-btn w-100 mt-2">
            Login
          </button>

        </form>

        <p className="text-center mt-3 text-light">
          Welcome back 👋
        </p>
      

      </div>

    </div>
  );
}

export default Login;