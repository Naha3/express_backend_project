const express = require("express");
require("dotenv").config();
const app = express();

const port = process.env.PORT || 5000;

app.use("/api/contact", require ("./routes/contactRoute"));
app.listen(port, () =>{
    console.log(`server is running on server localhost/${port}`);
})