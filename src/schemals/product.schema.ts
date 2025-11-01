import mongoose, { mongo } from "mongoose"

const ProductShema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        unique: true
    },
    description: {
        type: String,
        require: true,
    },
    image: {
        type: String,
        require: true,
    },
    author: {
        type: String,
        require: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: "Category",
    },
    content: {
        type: String,
        require: true,
    },
    hide: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

export const ProductModel = mongoose.model("Product", ProductShema)