import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddTransaction from './AddTransaction';
import "./signup.css";
function Signup() {
    const [userName,setuserName]=useState("");
    const [userPassword,setuserPassword]=useState("");
    const navigate=useNavigate();
       const handleSubmit=()=>{
        const user={
            userName,
            userPassword
        };
        localStorage.setItem("user",JSON.stringify(user));
        navigate("/AddTransaction");

        setuserName("");
        setuserPassword("");

       }
    return(
        <>

            <div className="signup">
            <h2>Signin</h2>
            <label htmlFor='Name'id="name" >Name:</label>
            <input type="text" placeholder="Username" id="name"
            value={userName}
            onChange={(e)=>setuserName(e.target.value)}/>
            <label htmlFor="password" id="pass">Password:</label>
            <input type="password" 
            value={userPassword}
            onChange={(e=>setuserPassword(e.target.value))}
            id="password"
            placeholder="Enter password"
            />
            <br></br>
            <button onClick={handleSubmit} className="submit">submit</button>
            </div>
        </> 
    );
}
export default Signup;