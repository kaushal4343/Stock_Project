import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    async function handleLogin(e) {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                form
            );

            console.log(response.data);

            // Save logged-in user
            localStorage.setItem(
                "Profile",
                JSON.stringify(response.data.user)
            );

            alert("Login Successful");

            navigate("/search");

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "Login failed"
            );
        }
    }

    return (
        <section className="auth-section">

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-lg-5">

                        <div className="auth-card">

                            <div className="text-center mb-4">

                                <i className="bi bi-graph-up-arrow display-3 text-info" />

                                <h2 className="mt-3">
                                    Welcome Back
                                </h2>

                                <p className="text-secondary">
                                    Login to continue
                                </p>

                            </div>


                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control auth-input"
                                        placeholder="Enter Email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                email: e.target.value
                                            })
                                        }
                                    />

                                </div>


                                <div className="mb-4">

                                    <label>
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control auth-input"
                                        placeholder="Enter Password"
                                        value={form.password}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                password: e.target.value
                                            })
                                        }
                                    />

                                </div>


                                <div className="d-grid">

                                    <button
                                        type="submit"
                                        className="btn btn-info text-dark fw-bold"
                                    >
                                        Login
                                    </button>

                                </div>

                            </form>


                            <div className="text-center mt-4">

                                Don't have an account?

                                <Link
                                    to="/register"
                                    className="text-info"
                                >
                                    Register
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Login;