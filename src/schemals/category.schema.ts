import mongoose from "mongoose"

const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        unique: true
    },
    description: {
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

export const CategoryModel = mongoose.model("Category", CategorySchema)