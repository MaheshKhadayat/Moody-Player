const mongoose = require("mongoose");

function connectDB(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("Database connnected")
    })
    .catch((err)=>{
        console.log("Not connected " + err.message)
    })
}

module.exports = connectDB