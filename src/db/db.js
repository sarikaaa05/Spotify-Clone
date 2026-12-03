const mongoose = require("mongoose");

/* works when I add this */
const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1","1.0.0.1"]);


async function connectDB() {
   
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Database connected successfully');
        
        
    }
    catch (error) {
        console.log('Database connection error:', error);
        
    }
 }

 module.exports = connectDB