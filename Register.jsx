import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register(){
   const [form,setForm] = useState({
    name: "",
    email: "",
    password: ""
   });
   const navigate = useNavigate();

   async function handleRegister(e) {

    e.preventDefault();

    try {

        const response = await axios.post(
            "http://localhost:5000/api/auth/register",
            form
        );

        console.log(response.data);

        alert("Registration Successful");

        navigate("/");

    } catch (err) {

        console.log(err);

        alert(
            err.response?.data?.message ||
            "Registration failed"
        );
    }
}
    return (
        <>
         <section className="auth-section">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-lg-5">
        <div className="auth-card">
          <div className="text-center mb-4">
            <i className="bi bi-person-plus-fill display-3 text-info" />
            <h2>Create Account</h2>
            <p className="text-secondary">Register to use Stock Manager</p>
          </div>
          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <label>Full Name</label>
              <input
                type="text"
                className="form-control auth-input"
                placeholder="Enter Name"
                value={form.name}
                onChange={(e)=>setForm({...form,name:e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control auth-input"
                placeholder="Enter Email"
                value={form.email}
                onChange={(e)=>setForm({...form,email:e.target.value})}
              />
            </div>
            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control auth-input"
                placeholder="Password"
                value={form.password}
                onChange={(e)=>setForm({...form,password:e.target.value})}
              />
            </div>
            <div className="mb-4">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control auth-input"
                placeholder="Confirm Password"
              />
            </div>
            <div className="d-grid">
              <button type="submit">
    Create Account
</button>
            </div>
          </form>
          <div className="text-center mt-4">
            Already have an account?
            <Link to={"/"} className="text-info">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        </>
    )
}

export default Register