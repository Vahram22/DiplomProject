import img from '../todo/img/danial-igdery-FCHlYvR5gJI-unsplash-1536x864.jpg'
import Todo from "./Todo";
import { useState } from "react";
function Login({ user, setshow1, show1 }) {
    let [mailvalue, setMailvalue] = useState("")
    let [passvalue, setPassvalue] = useState("")
    return <div className="parent" style={{
        backgroundImage: `url(${img})`
    }}>
        {show1 ? <Todo /> : <div className="form">
            <input className='input' type="text" placeholder="  Mail" value={mailvalue} onChange={(e) => {
                setMailvalue(e.target.value)
            }} />
            <input className='input' type="password" placeholder="  Password" value={passvalue} onChange={(e) => {
                setPassvalue(e.target.value)
            }} />
            <button className='button' onClick={() => {
                console.log(mailvalue);
                if (mailvalue == user.Mail && passvalue == user.password) {
                    setshow1(true)
                }

            }}> Log in</button>
        </div>}
    </div>
}
export default Login