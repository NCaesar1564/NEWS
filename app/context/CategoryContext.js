"use client"
import axios from "axios";
import { useRouter } from "next/navigation";

import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const CategoryContext = createContext({})
export const CategoryProvider = ({ children }) => {
    const router = useRouter()
    const [category, setCategory] = useState([])
    const [categoryHidden, setCategoryHidden] = useState([])
    const [categoryNoHidden, setCategoryNoHidden] = useState([])
    const [newCategory, setNewCategory] = useState({
        name: "",
        description: "",
        hide: false
    })
    const [dialog, setDialog] = useState(false)
    const [selectedId, setSelectedId] = useState(null)
    useEffect(() => {
        axios.get("http://localhost:8080/category")
            .then(res => setCategory(res.data.data))
            .catch(err => console.error(err))
        axios.get("http://localhost:8080/category/hide")
            .then(res => setCategoryHidden(res.data.data))
            .catch(err => console.error(err))
        axios.get("http://localhost:8080/category/nohide")
            .then(res => setCategoryNoHidden(res.data.data))
            .catch(err => console.error(err))
    }, [category || categoryHidden || categoryNoHidden])

    const HandleDialog = (id) => {
        setDialog(!dialog)
        setSelectedId(id)
    }
    //onChange
    const HandleChange = (e) => {
        const { name, value } = e.target
        setNewCategory((prev) => ({ ...prev, [name]: value }))
    }
    //Create
    const HandleCreate = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`http://localhost:8080/category`, newCategory)
            setCategory((list) => [...list, res.data])
            toast.success("Create Successfully")
            setNewCategory({
                name: "",
                description: "",
                hide: false
            })
            router.push('/category/all')
        }
        catch (err) {
            toast.error(err.message || "Create Failed")
        }
    }
    const HandleHide = async (id, hide) => {
        try {
            const res =await axios.put(`http://localhost:8080/category/state/${id}`, {hide})
            setCategory(prev => prev.map(c => c._id === id ? res.data : c))
            toast.success("Update Successfully")
        }
        catch {
            toast.error("Update Failed")
        }
    }
    //Delele
    const HandleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/category/${id}`)
            setCategory(prev => prev.filter(c => c._id !== id))
            toast.success("Delete Successfully")
            setSelectedId(null)
            setDialog(false)
        }
        catch (err) {
            toast.error(err.message)
        }
    }
    return (
        <CategoryContext.Provider
            value={{
                HandleDialog,
                HandleChange,
                HandleCreate,
                HandleDelete,
                HandleHide,
                newCategory,
                selectedId,
                dialog,
                category,
                categoryHidden,
                categoryNoHidden,
            }}>
            {children}
        </CategoryContext.Provider>
    )
}