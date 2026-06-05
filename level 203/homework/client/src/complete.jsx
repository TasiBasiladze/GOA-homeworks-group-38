import frontCard from "../images/bg-card-front.png"
import backCard from "../images/bg-card-back.png"
import logo from "../images/card-logo.svg"
import complete from "../images/icon-complete.svg"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Complete(){
    const [number, setNumber] = useState("0000 0000 0000 0000");
    const [name, setName] = useState("JANE APPLESEED");
    const [mm, setMm] = useState("00");
    const [yy, setYy] = useState("00")
    const [cvc, setCvc] = useState("000")
    const navigate = useNavigate()

    function handleClick(){
        localStorage.removeItem("allowed")
        navigate("/")
    }

    return (
        <div className="container">
              
            <div className="gr1">
                <img src={logo} className="logo"/>
                <img src={frontCard} className="img1"/>
                <img src={backCard} className="img2"/>
                <p className="cardinfo" id="cardinfo1">{number}</p>
                <p className="cardinfo" id="cardinfo2">{name}</p>
                <p className="cardinfo" id="cardinfo3">{mm}/{yy}</p>
                <p className="cardinfo" id="cardinfo4">{cvc}</p>
            </div>
            <div className="gr2">
                <div className="complete">
                    <img src={complete} alt="" className="imgcomplete"/>
                    <p className="title">THANK YOU!</p>
                    <p className="added">We've added your card info</p>
                    <button onClick={handleClick}>Continue</button>
                </div>
            </div>
        </div>
    )
}

export default Complete