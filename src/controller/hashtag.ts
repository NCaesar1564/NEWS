import express, { request } from "express"
import { HashtagModel } from "../schemals/hashtag.schema"

export const GetAllHashtag = async (request: express.Request, response: express.Response) => {
    try {
        const hashtag = await HashtagModel.find()
        response.status(200).json({ data: hashtag })
    }
    catch {
        return response.status(400)
    }
}
export const GetHashtagById = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const hashtag = await HashtagModel.findById(id)
        response.status(200).json({ data: hashtag })
    }
    catch {
        return response.status(400)
    }
}
export const CreateHashtag = async (request: express.Request, response: express.Response) => {
    try {
        const { name, hide } = request.body
        const category = new HashtagModel({ name, hide })
        await category.save();
        response.status(200).json({ message: "Category  Created", data: category })
    }
    catch {
        response.status(400)
    }
}
export const DeleteCategory = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const category = await HashtagModel.findByIdAndDelete({ _id: id })
        return response.status(200).json({ message: "Deleted", data: category })
    }
    catch {
        return response.status(400)
    }
}