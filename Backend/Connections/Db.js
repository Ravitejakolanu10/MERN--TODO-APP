import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    text : {
        type : String,
        required : true,
    },
    contentRead: {
    type: Boolean,
    default: false,
  },

}, {timestamps : true});


const Model = mongoose.model("Model" , Schema);

export default Model;