require('dotenv').config()
const app = require("./src/app.js")

const cors = require('cors');
app.listen(3000, (req, res)=>{
    console.log("Server is running on port 3000")
})