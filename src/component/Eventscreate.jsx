import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function Eventscreate() {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);


  const [event, setEvent] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    image: null
  });

  const navig=useNavigate()

 
  const sendData = (e) => {
    const { name, value, files } = e.target;

    setEvent({
      ...event,
      [name]: name === "image" ? files[0] : value
    });
  };


  const saveData = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", event.title);
    formData.append("date", event.date);
    formData.append("location", event.location);
    formData.append("description", event.description);
    formData.append("event_image", event.image);

    axios.post("http://127.0.0.1:8000/event/", formData)
      .then((res) => {
        console.log(res.data);
        alert("Event Created ✅");
        navig('/events')

      })
      .catch((err) => {
        console.log(err.response?.data); 
        alert("Event Not Created ❌");
      });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#4e54c8,#8f94fb)"
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "500px",
          borderRadius: "15px"
        }}
        data-aos="zoom-in"
      >
        <h3 className="text-center fw-bold mb-4 text-primary">
          Create Event
        </h3>

        <form onSubmit={saveData}>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Event Title
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter event title"
              name="title"
              value={event.title}
              onChange={sendData}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Event Date
            </label>
            <input
              type="date"
              className="form-control"
              name="date"
              value={event.date}
              onChange={sendData}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Location
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter event location"
              name="location"
              value={event.location}
              onChange={sendData}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Description
            </label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Event description"
              name="description"
              value={event.description}
              onChange={sendData}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Event Image
            </label>
            <input
              type="file"
              className="form-control"
              name="image"
              onChange={sendData}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 text-white fw-semibold"
            style={{
              background: "linear-gradient(45deg,#ff512f,#dd2476)",
              border: "none"
            }}
          >
            Create Event
          </button>

        </form>
      </div>
    </div>
  );
}