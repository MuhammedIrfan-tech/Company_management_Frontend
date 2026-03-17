import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/event.css";
import axios from "axios";
export default function EventDisplay() {

  const [event,setEvent]=useState([]);

  useEffect(() => {

    AOS.init({ duration: 1000 });
    const res =  axios.get('http://127.0.0.1:8000/event/')
    .then((response)=>{
      
      console.log(response.data)
      setEvent(response.data.events)
    }
    ).catch(e=>console.log(e)
    )

  }, []);

  
  const deleteitem=(id)=>{
    console.log(id);
    
  
    axios.delete(`http://127.0.0.1:8000/event/${id}/`)
    .then((res)=>{
      console.log(res);
      alert('Removed......')
      
    }).catch((e)=>{

      console.log('error');
      
    })
  }

  return (

    <div className="event-bg">

      <div className="container py-5">

        <h2 className="text-center text-white fw-bold mb-5">
          Company Events
        </h2>

        <div className="row g-4">

          {/* Event Card */}
          {event.map((item)=>{



             return <div className="col-md-4" data-aos="fade-up">

            <div className="event-card">

              {/* Icons */}
              <div className="event-icons">
                <i className="bi bi-pencil-square edit-icon"></i>
                <i className="bi bi-trash-fill delete-icon btn" onClick={()=>deleteitem(item.id)} ></i>
              </div>

              <img
                src={`http://127.0.0.1:8000/${item.event_image}`}
                className="event-img"
                alt="event"
              />

              <div className="event-content">

                <h5 className="text-white">
                {item.title}
                </h5>

                <p className="text-light small">
                 {item.description}
                </p>

                <span className="badge bg-warning text-dark">
                  {item.date}
                </span>

              </div>

            </div>

          </div>


         })}
         

        </div>

      </div>

    </div>
  );
}