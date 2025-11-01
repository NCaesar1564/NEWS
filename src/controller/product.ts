import express, { request } from "express"
import { ProductModel } from "../schemals/product.schema"

export const GetAllProduct = async (request: express.Request, response: express.Response) => {
    try {
        const product = await ProductModel.find();
        return response.status(200).json({ data: product })
    }
    catch {
        return response.status(400)
    }
}
export const GetAllProductActive = async (request: express.Request, response: express.Response) => {
    try {
        const product = await ProductModel.find({ hide: false });
        return response.status(200).json({ data: product })
    }
    catch (err: any) {
        return response.status(400)
    }
}
export const GetAllProductInActive = async (request: express.Request, response: express.Response) => {
    try {
        const product = await ProductModel.find({ hide: true });
        return response.status(200).json({ data: product })
    }
    catch (err: any) {
        return response.status(400)
    }
}
export const GetProductById = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params;
        const product = await ProductModel.findById(id)
        return response.status(200).json({ data: product })
    }
    catch {
        return response.status(400)
    }
}
export const CreateProduct = async (request: express.Request, response: express.Response) => {
    try {
        const { format, name, description, image, author, category, content, hide } = request.body
        const product = new ProductModel({
            name,
            description,
            image,
            author,
            category,
            content,
            hide
        })
        await product.save()
        return response.status(201).json({ message: "Article Created", data: product })
    }
    catch {
        return response.status(400)
    }
}
export const UpdateState = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const product = await ProductModel.findById(id)
        if (!product) {
            return response.status(404).json({ message: "Product not found" })
        }
        product.hide = !product.hide
        await product.save()
        return response.status(200).json({ message: "Article visibility toggled", data: product })
    } catch (err) {
        return response.status(500).json({ message: "Server error" })
    }
}
export const UpdateProduct = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params
        const {name, description, image, author, category, content, hide } = request.body
        const product = await ProductModel.findById(id);
        if (product) {
            product.name = name
            product.description = description
            product.author = author
            product.category = category
            product.image = image
            product.content = content
            product.hide = hide
            await product.save()
            return response.status(200).json({ message: "Article Updated", data: product })
        }
        return response.status(400)
    }
    catch {
        return response.status(400)
    }
}
export const DeleteProduct = async (request: express.Request, response: express.Response) => {
    try {
        const { id } = request.params;
        const product = await ProductModel.findByIdAndDelete({ _id: id })

        return response.status(200).json({ message: "Article Updated", data: product })
    }
    catch {
        return response.status(400)
    }
}