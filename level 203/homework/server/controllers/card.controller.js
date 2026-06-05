const { readFile, writeFile } = require("../utils/helpers");
const cardInfo = readFile("../database/cardInfo.json");

const addCardInfo = (req, res) => {
    const { name, cardNumber, mm, yy, cvc } = req.body;
    
    const errors = {};

    if (!name) errors.name = "Can't be blank";
    if (!cardNumber) errors.cardNumber = "Can't be blank";
    if (!mm) errors.mm = "Can't be blank";
    if (!yy) errors.yy = "Can't be blank";
    if (!cvc) errors.cvc = "Can't be blank";

    const cleanedCardNumber = cardNumber.split(" ").join("");
    
    if (isNaN(cleanedCardNumber)) errors.cardNumber = "Wrong format, numbers only";
    if (isNaN(mm)) errors.mm = "Wrong format, numbers only";
    if (isNaN(yy)) errors.yy = "Wrong format, numbers only";
    if (isNaN(cvc)) errors.cvc = "Wrong format, numbers only";

    if(errors.cardNumber !== "Can't be blank"){
        if (cleanedCardNumber.length !== 16) errors.cardNumber = "Enter valid card number (16 digits)";
    }
    if(errors.mm !== "Can't be blank"){
        if (mm.length !== 2 || Number(mm) > 12 || Number(mm) < 1) errors.mm = "Invalid date";
    }
    if(errors.yy !== "Can't be blank"){
        if (yy.length !== 2) errors.yy = "Invalid date";
    }
    if(errors.cvc !== "Can't be blank"){
        if (cvc.length !== 3) errors.cvc = "Invalid CVC";
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({ data: errors });
    }

    cardInfo.push({ id: Date.now(), name, cardNumber, mm, yy, cvc });
    writeFile(cardInfo, "../database/cardInfo.json");
    
    return res.json({ message: "you added your card successfully", data: cardInfo });
};

module.exports = addCardInfo;