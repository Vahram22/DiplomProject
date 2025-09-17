import { useForm } from "react-hook-form"
import './registration.css'
import img from '../todo/img/danial-igdery-FCHlYvR5gJI-unsplash-1536x864.jpg'

function Registration({ setshow, setUser, user }) {
    let { register, handleSubmit, reset, formState: { errors } } = useForm({ mode: "onSubmit" })
    let onSubmit = (data) => {
        console.log(data);
        setUser([...user, data])
        setshow(true)
        reset()
    }

    return <div className="parent" style={{
        backgroundImage: `url(${img})`
    }}>

        <form className="form" onSubmit={handleSubmit(onSubmit)}>

            <input className="input" style={{
                background: errors?.name?.message ? "red" : "rgb(233, 205, 151)"
            }} type="text" placeholder="  Name" {...register("name", {
                minLength: {
                    value: 2,
                    message: "name is cannot be less than 2 letters"
                },
                maxLength: {
                    value: 16,
                    message: "cannot be more than 15 characters"
                },
                pattern: {
                    value: /^[A-Z][a-z]+/,
                    message: "doesnt meet validation"
                }
            })} />
            <p style={{ color: "red" }}>{errors?.name?.message}</p>

            <input className="input" style={{
                background: errors?.Mail?.message ? "red" : "rgb(233, 205, 151)"
            }} type="text" placeholder="  Mail" {...register("Mail", {
                minLength: {
                    value: 5,
                    message: "name is cannot be less than 5 letters"
                },
                maxLength: {
                    value: 40,
                    message: "cannot be more than 40 characters"
                },
                pattern: {
                    value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "doesnt meet validation"

                },
            }
            )} />
            <p style={{ color: "red" }}>{errors?.Mail?.message}</p>

            <input className="input" style={{
                background: errors?.password?.masage ? "red" : "rgb(233, 205, 151)"
            }} type="password" placeholder="  Password" {...register("password", {
                minLength: {
                    value: 8,
                    message: "password is cannot be less 8 letters"
                },
                maxLength: {
                    value: 16,
                    message: "password ic connat be more 16 letters"
                },
                pattern: {
                    value: /^/,
                    message: "doesnt meet validation"
                }
            })} />
            <p style={{ color: "red" }}>{errors?.password?.message}</p>
     
            <button className="button">Registration</button>
    
        </form>


    </div>
}
export default Registration