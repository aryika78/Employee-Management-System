import mongoose from "mongoose";

const connectDB = async (DATABASE_URL) =>{
    try{
        const DB_OPTIONS = {
            dbName : 'emsDB',
        }
        await mongoose.connect(DATABASE_URL,DB_OPTIONS)
        console.log(`Mongoose connected succesafully to ${DATABASE_URL}`)
    }catch (err) {
        console.log(err)
    }

}

export default connectDB;