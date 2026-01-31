import mongoose from "mongoose";

export const connectDB = async () =>{
    try{    
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    }catch(error){
        console.error(`ERROR: ${error.message}`);
        process.exit(1); // proccess code kalo 1 artinya ada error, 0 success
    }
}