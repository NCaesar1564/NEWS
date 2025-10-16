"use client"
import { createContext, useState } from "react";
import { ArticleProvider } from "./ArticleContext";
import { CategoryProvider } from './CategoryContext'
import { UserProvider } from './UserContext'
export const AppContext = createContext({})

export const AppProvider = ({ children }) => {
    const [sidebar, setSidebar] = useState(false);
    const listPage = [
        { id: 1, nameCard: "Trang chủ", slug: "/", className: "bg-blue-500 shadow-blue-500" },
        { id: 2, nameCard: "Tất cả bài viết", slug: "/article/all", className: "bg-red-500 shadow-red-500" },
        { id: 4, nameCard: "Bài viết hoạt động", slug: "/article/active", className: "bg-yellow-500 shadow-yellow-500" },
        { id: 3, nameCard: "Bài viết bị ẩn", slug: "/article/inactive", className: "bg-green-500 shadow-green-500" },
        { id: 5, nameCard: "Tất cả danh mục", slug: "/category/all", className: "bg-purple-500 shadow-purple-500" },
        { id: 7, nameCard: "Danh mục hoạt động", slug: "/category/active", className: "bg-orange-500 shadow-orange-500" },
        { id: 6, nameCard: "Danh mục bị ẩn", slug: "/category/inactive", className: "bg-pink-500 shadow-pink-500" },
        { id: 8, nameCard: "Tất cả hashtag", slug: "/hashtag", className: "bg-cyan-500 shadow-cyan-500" },
    ]
    const HandleOpen = () => {
        setSidebar(!sidebar)
    }
    return (
        <AppContext.Provider value={{ HandleOpen, sidebar, listPage }}>
            <UserProvider>
                <ArticleProvider>
                    <CategoryProvider>
                        {children}
                    </CategoryProvider>
                </ArticleProvider>
            </UserProvider>
        </AppContext.Provider>
    )
}