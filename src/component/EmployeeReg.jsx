import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/employee.css";
import axios from "axios";

export default function EmployeeReg() {

  const [empdata, setData] = useState({
    name: "",
    age: "",
    email: "",
    designation: "",
    address: "",
    image: null
  });

  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const formdatas = (e) => {

    const { name, value, files } = e.target;

    if (name === "image") {
      setData({ ...empdata, image: files[0] });
    } else {
      setData({ ...empdata, [name]: value });
    }
  };

  const sendData = (event) => {

    event.preventDefault();

    const datas = new FormData();

    datas.append("name", empdata.name);
    datas.append("age", empdata.age);
    datas.append("email", empdata.email);
    datas.append("designation", empdata.designation);
    datas.append("address", empdata.address);
    datas.append("image", empdata.image);

    axios.post("http://127.0.0.1:8000/register-employee/", datas, {

      headers: {
        Authorization: `Token ${localStorage.getItem("user_token")}`,
        "Content-Type": "multipart/form-data"
      }

    })
    .then((response) => {

      console.log(response.data);
      alert("Employee Registered Successfully");

      setData({
        name: "",
        age: "",
        email: "",
        designation: "",
        address: "",
        image: null
      });

    })
    .catch((error) => {

      console.log(error);
      alert("Employee registration failed");

    });
  };

  return (
    <div className="employee-bg d-flex justify-content-center align-items-center">

      <div className="employee-card shadow-lg" data-aos="zoom-in">

        <h3 className="text-center mb-4 text-white fw-bold">
          Employee Registration
        </h3>

        <form onSubmit={sendData} encType="multipart/form-data">

          <div className="row">

            <div className="col-md-6 mb-3" data-aos="fade-right">
              <input
                type="text"
                className="form-control modern-input"
                placeholder="Employee Name"
                name="name"
                value={empdata.name}
                onChange={formdatas}
              />
            </div>

            <div className="col-md-6 mb-3" data-aos="fade-left">
              <input
                type="number"
                className="form-control modern-input"
                placeholder="Age"
                name="age"
                value={empdata.age}
                onChange={formdatas}
              />
            </div>

            <div className="col-md-6 mb-3" data-aos="fade-right">
              <input
                type="email"
                className="form-control modern-input"
                placeholder="Email"
                name="email"
                value={empdata.email}
                onChange={formdatas}
              />
            </div>

            <div className="col-md-6 mb-3" data-aos="fade-left">
              <select
                className="form-control modern-input"
                name="designation"
                value={empdata.designation}
                onChange={formdatas}
              >
                <option value="">Select Designation</option>
                <option value="SDV">Software Developer</option>
                <option value="AIENG">AI Engineer</option>
                <option value="DA">Data Analyst</option>
              </select>
            </div>

            <div className="col-12 mb-3" data-aos="fade-up">
              <textarea
                className="form-control modern-input"
                placeholder="Address"
                name="address"
                value={empdata.address}
                onChange={formdatas}
              ></textarea>
            </div>

            <div className="col-12 mb-3" data-aos="fade-up">
              <input
                type="file"
                className="form-control modern-input"
                name="image"
                onChange={formdatas}
              />
            </div>

          </div>

          <button className="btn register-btn w-100 mt-2" type="submit">
            Register Employee
          </button>

        </form>

      </div>

    </div>
  );
}