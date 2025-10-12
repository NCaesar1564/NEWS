"use client"
import { createContext, useState } from "react";
import { ArticleProvider } from "./ArticleContext";

export const AppContext = createContext({})

export const AppProvider = ({ children }) => {
    const [sidebar, setSidebar] = useState(false);
    const listPage = [
        { id: 1, nameCard: "Trang chủ", slug: "/", className: "bg-blue-500 shadow-blue-500" },
        { id: 2, nameCard: "Tất cả bài viết", slug: "/article/all", className: "bg-red-500 shadow-red-500" },
        { id: 3, nameCard: "Bài viết bị ẩn", slug: "/article/inactive", className: "bg-green-500 shadow-green-500" },
        { id: 4, nameCard: "Bài viết hoạt động", slug: "/article/active", className: "bg-yellow-500 shadow-yellow-500" },
    ]
    const HandleOpen = () => {
        setSidebar(!sidebar)
    }
    return (
        <AppContext.Provider value={{ HandleOpen, sidebar, listPage }}>
            <ArticleProvider>
                {children}
            </ArticleProvider>
        </AppContext.Provider>
    )
}