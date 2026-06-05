import frontCard from "../images/bg-card-front.png"
import backCard from "../images/bg-card-back.png"
import logo from "../images/card-logo.svg"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CardInfo(){
    const [number, setNumber] = useState("");
    const [name, setName] = useState("");
    const [mm, setMm] = useState("");
    const [yy, setYy] = useState("");
    const [cvc, setCvc] = useState("");
    const [errors, setErrors] = useState({});
    const navigate = useNavigate()
    

    function cardNumberFormatting(e){
        const cardNumber = e.target.value;
        let cleanedNumber = cardNumber.split(" ").join("");

        let formattedNumber = "";

        for(let i = 0; i < cleanedNumber.length; i++){
            if(i !== 0 && i % 4 === 0){
                formattedNumber += " ";
            }

            formattedNumber += cleanedNumber[i];
        }

        setNumber(formattedNumber);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        

        try {
            const response = await fetch("http://localhost:3000/card/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    cardNumber: number,
                    mm,
                    yy,
                    cvc,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors(data.data);
                return;
            }
            
            setErrors({});
            localStorage.setItem("allowed", "true");
            navigate("/complete")

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container">
          
          <div className="gr1">
            <img src={logo} className="logo"/>
            <img src={frontCard} className="img1"/>
            <img src={backCard} className="img2"/>
            <p className="cardinfo" id="cardinfo1">{number === "" ? "0000 0000 0000 0000" : number}</p>
            <p className="cardinfo" id="cardinfo2">{name === "" ? "JANE APPLESEED" : name}</p>
            <p className="cardinfo" id="cardinfo3">{mm === "" ? "00" : mm}/{yy === "" ? "00" : yy}</p>
            <p className="cardinfo" id="cardinfo4">{cvc === "" ? "000" : cvc}</p>
          </div>
          <div className="gr2">
            <form>
              <div className="labelscontainer">
                <div className="minilabelscontainer">
                  <label htmlFor="name">CARDHOLDER NAME</label>
                  <input type="text" style={{border: Object.keys(errors).includes("name") ? "1px solid rgb(254, 42, 42)" : "1px solid black"}} value={name} onChange={(e) => setName(e.target.value)} name="name" className="t" id="name" placeholder="e.g. Jane Appleseed"/>
                  <p className="error">{errors.name}</p>
                </div>
                <div className="minilabelscontainer">
                  <label htmlFor="number">CARD NUMBER</label>
                  <input type="text" name="number" style={{border: Object.keys(errors).includes("cardNumber") ? "1px solid rgb(254, 42, 42)" : "1px solid black"}} value={number} onChange={cardNumberFormatting} maxLength="19" className="t" id="number" placeholder="e.g. 1234 5678 9123 0000"/>
                  <p className="error">{errors.cardNumber}</p>
                </div>
              </div>
              <span>
                <div>
                  <label id="expiry-label">EXP. DATE (MM/YY)</label>
                  <label htmlFor="cvc" id="cvclabel">CVC</label>
                </div>
                <div>
                  <input type="text" name="mm" style={{border: Object.keys(errors).includes("mm") ? "1px solid rgb(254, 42, 42)" : "1px solid black"}} value={mm} onChange={(e) => setMm(e.target.value)} maxLength="2" className="mmyy" id="mm" placeholder="MM" aria-labelledby="expiry-label"/>
                  <input type="text" name="yy" style={{border: Object.keys(errors).includes("yy") ? "1px solid rgb(254, 42, 42)" : "1px solid black"}} value={yy} onChange={(e) => setYy(e.target.value)} maxLength="2" className="mmyy" id="yy" placeholder="YY" aria-labelledby="expiry-label"/>
                  <input type="text" name="cvc" style={{border: Object.keys(errors).includes("cvc") ? "1px solid rgb(254, 42, 42)" : "1px solid black"}} value={cvc} onChange={(e) => setCvc(e.target.value)} maxLength="3" className="cvc" id="cvc" placeholder="e.g. 123"/>
                </div>
                <div className="errors">
                  <p className="error">{errors.mm || errors.yy || ""}</p>
                  <p className="error">{errors.cvc}</p>
                </div>
              </span>
              <button onClick={handleSubmit}>Confirm</button>
            </form>
          </div>
        </div>
      )
}

export default CardInfo