import { useState } from "react";
import { BottomWarming } from "../components/BottomWarning";
import { Button } from "../components/Button";
import { Heading } from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";
import axios from "axios";
import { Navigate , useNavigate} from "react-router-dom";


export const Signin = () => {
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const navigate = useNavigate();
    return <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col justify-center">
            <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
                <Heading label={"Sign In"} />
                <SubHeading label={"Enter your creadtionals to SignIn"} />
                <InputBox onChange={e => {
                    setEmail(e.target.value);
                }} placeholder= "balaji@gmail.com" label={"Email"} />
                <InputBox onChange={e => {
                    setPassword(e.target.value);
                }} placeholder= "123455" label={"Password"} />
                <div className="pt-4">
                    <Button onClick={ async () => {
                        const res = await axios.post("https://localhost:3000/api/v1/user/signin" , {
                            username : email,
                            password : password
                        });
                        if(res) {
                            localStorage.setItem("token" , res.data.token);
                            navigate("/dashboard");
                        }

                    }} label={"Sign In"} />
                </div>
                <BottomWarming label={"Don't have an account?"} buttonText={"sign Up"} to={"/signup"} />
                
            </div>
        </div>
    </div>
}