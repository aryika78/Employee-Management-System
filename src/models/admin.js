import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, trim: true },
    profileImage: {type:String},
    createdon: { type: Date, default: Date.now }
});

const adminModel = mongoose.model("admin", adminSchema);

export default adminModel;
