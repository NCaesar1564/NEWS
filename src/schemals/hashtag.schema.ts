import mongoose from "mongoose"

const HashtagSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        unique: true
    },
    hide: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

export const HashtagModel = mongoose.model("Hashtag", HashtagSchema)