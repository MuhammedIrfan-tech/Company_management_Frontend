import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from './component/Login';
import Register from './component/Register';
import Home from './component/Home';
import EmployeeReg from './component/EmployeeReg';
import DisplayEmployee from './component/DisplayEmployee';
import EventDisplay from './component/EventDisplay';
import Eventscreate from './component/Eventscreate';

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/employee-register" element={<EmployeeReg/>} />
        <Route path="/employees" element={<DisplayEmployee/>} />
        <Route path="/events" element={<EventDisplay/>} />
        <Route path="/create-event" element={<Eventscreate/>} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;