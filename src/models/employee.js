import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    gender: { type: String, required: true},
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, trim: true },
    status: { type: String, required: true},
    profileImage: {type:String},
    createdon: { type: Date, default: Date.now }
});

const employeeModel = mongoose.model("employee", employeeSchema);

export default employeeModel;