import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/home.css";
import axios from "axios";
import { Link } from "react-router-dom";
export default function Home() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("user_token");

    if (token) {
      axios
        .get("http://127.0.0.1:8000/dashboard/", {
          headers: { Authorization: `Token ${token}` },
        })
        .then((res) => {
          console.log(res.data);
          localStorage.setItem("user", res.data.user);
          setUsername(res.data.user);
        })
        .catch((e) => {
          console.log(e);
        });
    }
  }, []);

  return (
    <div className="home-bg">
      {/* Top-left profile bar */}
      <div
        className="d-flex justify-content-start align-items-center p-3 bg-dark text-white"
        style={{ position: "fixed", width: "100%", top: 0, left: 0, zIndex: 1000 }}
      >
        <span style={{ marginLeft: "15px" }}>
          Welcome, <strong>{username || "Guest"}</strong>
        </span>
      </div>

      <div className="container py-5" style={{ paddingTop: "60px" }}>
        <h2 className="text-center mb-5 fw-bold text-white dashboard-title">
          Employee Management Dashboard
        </h2>

        <div className="row g-4">
          {/* Add Employee */}
          <div className="col-md-4" data-aos="fade-right">
            <div className="card dashboard-card text-center">
              <h4 className="text-success">Add Employee</h4>
              <p>Add new employee details</p>
              <button className="btn btn-success w-100"><Link to={"/employee-register"} style={{color:"white",textDecoration:"none"}}>Add Employee</Link></button>
            </div>
          </div>

          {/* View Employees */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card dashboard-card text-center">
              <h4 className="text-primary">View Employees</h4>
              <p>See employee list</p>
              <button className="btn btn-primary w-100"><Link to={"/employees"} style={{color:'white',textDecoration:'none'}}>View List</Link></button>
            </div>
          </div>

          {/* Manage Employees */}
          <div className="col-md-4" data-aos="fade-left">
            <div className="card dashboard-card text-center">
              <h4 className="text-danger">Events</h4>
              <p>Event held in company</p>
              <button className="btn btn-danger w-100">Event</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}