import mongoose from "mongoose"


const DBConnection = async() => {
    if (mongoose.Connection.readyState >= "1") return
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected Successfully")
    } catch (error) {
        console.log(error || "DB connection failed.")
        throw new Error("DB Connection Failed.")
    }
}

export default DBConnection