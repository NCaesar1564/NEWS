import express, { request } from "express"
import { CategoryModel } from "../schemals/category.schema"

export const GetAllCategory = async (request: express.Request, response: express.Response) => {
    try {
        const category = await CategoryModel.find()
        response.status(200).json({ data: category })
    }
    catch {
        return response.status(400)
    }
}
export const GetCategoryActive = async (request: express.Request, response: express.Response) => {
    try {
        const category = await CategoryModel.find({ hide: false })
        response.status(200).json({ data: category })
    }
    catch {
        return response.status(400)
    }
}
export const GetCategoryInActive = async (request: express.Request, response: express.Response) => {
    try {
        const category = await CategoryModel.find({ hide: true })
        response.status(200).json({ data: category })
    }
    catch {
        return response.status(400)
    }
}
export const GetCategoryById = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const category = await CategoryModel.findById(id)
        response.status(200).json({ data: category })
    }
    catch {
        return response.status(400)
    }
}
export const CreateCategory = async (request: express.Request, response: express.Response) => {
    try {
        const { name, description, hide } = request.body
        const category = new CategoryModel({
            name,
            description,
            hide
        })
        await category.save();
        response.status(200).json({ message: "Category  Created", data: category })
    }
    catch {
        response.status(400)
    }
}
export const UpdateState = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const category = await CategoryModel.findById(id)
        if (!category) {
            return response.status(404).json({ message: "Not Found" })
        }
        category.hide = !category.hide
        await category.save()
    }
    catch {
        return response.status(400).json({ message: "Not Found" })
    }

}
export const UpdateCategory = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const { name, description, hide } = request.body
        const product = await CategoryModel.findById(id);
        if (product) {
            product.name = name
            product.description = description
            product.hide = hide
            await product.save()
            return response.status(200).json({ message: "Updated", data: product })
        }
        return response.status(400)
    }
    catch {
        response.status(400).json("Not Found")
    }
}
export const DeleteCategory = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const category = await CategoryModel.findByIdAndDelete({ _id: id })
        return response.status(200).json({ message: "Deleted", data: category })
    }
    catch {
        return response.status(400)
    }
}