import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/Display.css";
import axios from "axios";
export default function DisplayEmployee() {

  const [employee,setEmployee] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    const res = axios.get('http://127.0.0.1:8000/register-employee/',{
      headers:{
        Authorization:`Token ${localStorage.getItem('user_token')}`
      }
    })
    res.then((data)=>{

      console.log(data.data.employee);
      setEmployee(data.data.employee)
      
    }).catch((e)=>{
      console.log(e);
      
    })


  }, []);

  const [name,setName]=useState("");
  const Search=()=>{

      const res = axios.get(`http://127.0.0.1:8000/register-employee/${name}`,{

        headers:{

          Authorization:`Token ${localStorage.getItem('user_token')}`
        }
      })

      res.then((response)=>{

        console.log(response.data);
        if (response.data !=null)
        {
          alert('The user is existed')
        }
       
      }).catch((e)=>{

        console.log(e);
        
      })

  }

  return (

    <div className="employee-display-bg">

      <div className="container py-5">

        <h2 className="text-center text-white mb-4 fw-bold">
          Employees
        </h2>

        {/* Search Bar */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-6">
            <div className="input-group shadow">

              <input
                type="text"
                className="form-control"
                placeholder="Search Employee by ID" onChange={(e)=>{setName(e.target.value)}}
              />

              <button className="btn btn-warning fw-semibold" onClick={Search}>
                <i className="bi bi-search me-2"></i>
                Search
              </button>

            </div>
          </div>
        </div>

        <div className="row g-4">

         {employee.map((users)=> (

  <div className="col-md-4" data-aos="fade-up" key={users.id}>

    <div className="employee-card">

      <div className="text-center">

        <img
          src={`http://127.0.0.1:8000${users.image}`}
          alt="profile"
          className="employee-img"
        />

        <h5 className="mt-3 text-white">{users.name}</h5>

        <p className="text-light mb-1">{users.designation}</p>

        <p className="text-light small">{users.email}</p>

      </div>

    </div>

  </div>

))}
          {/* Employee Card */}
         

        </div>

      </div>

    </div>
  );
}