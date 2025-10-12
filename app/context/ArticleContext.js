"use client"
import axios from "axios";
import { useRouter } from "next/navigation";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const ArticleContext = createContext()
export const ArticleProvider = ({ children }) => {
    // <------ VARIABLE ------->
    const router = useRouter()
    const [article, setArticle] = useState([])
    const [articleHidden, setArticleHidden] = useState([])
    const [articleNoHidden, setArticleNoHidden] = useState([])
    const [newArticle, setNewArticle] = useState({
        format: "",
        name: "",
        description: "",
        image: "",
        author: "",
        content: "",
        hide: false
    });
    const [content, setContent] = useState(null)
    const [dialog, setDialog] = useState(false)
    const [selectedId, setSelectedId] = useState(null)

    //  <------ FUNCTION ------->
    const HandleMouseEnter = (id) => setContent(id)
    const HandleMouseLeave = () => setContent(null)
    const HandleDialog = (id) => {
        setDialog(!dialog)
        setSelectedId(id)
    }
    const HandleContentChange = (newContent) => { setNewArticle((prev) => ({ ...prev, content: newContent })); };
    const HandleChange = (e) => {
        const { name, value } = e.target
        setNewArticle((prev) => ({ ...prev, [name]: value }))
    }
    //READ
    useEffect(() => {
        //all Article
        axios.get('http://localhost:8080/product')
            .then(res => setArticle(res.data.data))
            .catch(err => toast.error(err.message))
        //Article !Hide
        axios.get("http://localhost:8080/product/NoHide")
            .then(res => setArticleNoHidden(res.data.data))
            .catch(err => toast.error(err.message))
        //Article Hide
        axios.get("http://localhost:8080/product/Hide")
            .then(res => setArticleHidden(res.data.data))
            .catch(err => toast.error(err.message))
    }, [article || articleHidden || articleNoHidden])
    //CREATE
    const HandleCreate = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`http://localhost:8080/product`, newArticle)
            setArticle((list) => [...list, res.data])
            toast.success("Create Successfully")
            setNewArticle({
                format: "",
                name: "",
                description: "",
                image: "",
                author: "",
                content: "",
                hide: false
            })
            router.push('/')
            setInterval(() => {
                window.location.reload()
            }, 200);
        }
        catch (err) {
            toast.error(err.message || "Create Failed")
        }
    }
    //SORT DELETE
    const HandleHide = async (id, hide) => {
        try {
            const res = await axios.put(`http://localhost:8080/product/state/${id}`, { hide })
            setArticle(prev => prev.map(a=>a._id === id ? res.data.data : a))
            toast.success("Article was updated")
        }
        catch (err) {
            toast.error(err.message)
        }
    }
    //DELETE
    const HandleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/product/${id}`)
            setArticle(article.filter(a => a._id !== id))
            toast.success("Successfully")
            setSelectedId(null)
            setDialog(false)
        }
        catch (err) {
            toast.error(err.message || 'Lỗi')
        }
    }

    return (
        <ArticleContext.Provider
            value={{
                HandleDelete,
                HandleCreate,
                HandleMouseEnter,
                HandleMouseLeave,
                HandleChange,
                HandleContentChange,
                HandleHide,
                HandleDialog,
                articleHidden,
                articleNoHidden,
                selectedId,
                newArticle,
                article,
                content,
                dialog
            }}>
            {children}
        </ArticleContext.Provider>
    )
}