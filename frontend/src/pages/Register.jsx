import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register (){
    const [form , setForm] = useState({username:"",email:"", password:""})
    const navigate = useNavigate()

    const handlechange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch("http://localhost:3000/user/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            })
            console.log(response)
            const result = await response.json()
            console.log(result)

            if (response.ok) {

                navigate('/')
            }
            else {
                alert("Login failed")
            }
        }
        catch (error) {
            console.log(error)
        }
    }
    return (
         <div className="container mt-5" >
                    <h2 className="mb-4 text-center">User Login</h2>
                    <form onSubmit={handleSubmit}>

                        
                        <div className="mb-3">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                name="username"
                                id="username"
                                className="form-control"
                                placeholder="Enter Username"
                                value={form.username}
                                onChange={handlechange}
                                required
                            />
                        </div>
        
                        <div className="mb-3">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className="form-control"
                                placeholder="Enter Email"
                                value={form.email}
                                onChange={handlechange}
                                required
                            />
                        </div>
        
                        
                      
        
                        <div className="mb-3">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                name="password"
                                id="password"
                                className="form-control"
                                placeholder="Enter Password"
                                value={form.password}
                                onChange={handlechange}
                                required
                            />
                        </div>
        
                        <button type="submit" className="btn btn-primary w-100"> Register</button>
                    </form>
        
                    <div className="mt-3 text-center">
                        <Link to="/">Already Account? Login</Link>
                    </div>
                </div>
    )

} 
export default Register