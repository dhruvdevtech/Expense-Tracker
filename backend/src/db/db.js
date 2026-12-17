const mongoose = require("mongoose")

async function connectDB () {
    try {
        // Connection URI for MongoDB compass
        await mongoose.connect(process.env.MONGODB_LOCAL_URI)

        // Connection URI for MongoDB Cluster
        // await mongoose.connect(process.env.MONGODB_ATLAS_CLUSTER_URI)
        console.log("Database connected successfully")
    }
    catch(e) {
        console.log("Error connecting db : "+e);
    }
}

module.exports = connectDB