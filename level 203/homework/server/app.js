const express = require("express");
const app = express();
const cardRouter = require("./routers/cardRouter");
const cors = require("cors")
app.use(cors());
app.use(express.json())
app.use("/card", cardRouter);

app.listen(3000, () => {
    console.log("app is listening...")
})