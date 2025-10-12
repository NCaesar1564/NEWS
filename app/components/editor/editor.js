"use client"
import dynamic from "next/dynamic"
import { useContext } from "react"
import { ArticleContext } from "../../context/ArticleContext"

const Editor = dynamic(
  () => import("@tinymce/tinymce-react").then((mod) => mod.Editor),
  { ssr: false }
)

export default function TinyMCEEditor() {
  const { HandleContentChange, newArticle } = useContext(ArticleContext)

  return (
    <Editor
      textareaName="content"
      value={newArticle.content}
      onEditorChange={HandleContentChange}
      apiKey="b1yvkf8u9wtbwfzsaan5k2leotsendhpx71w7wxppxw625t2"
      init={{
        height: 500,
        menubar: true,
        plugins: [
          "advlist", "autolink", "lists", "link", "image", "charmap", "preview",
          "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
          "insertdatetime", "media", "table", "code", "help", "wordcount"
        ],
        toolbar:
          "undo redo | blocks | bold italic forecolor backcolor | " +
          "alignleft aligncenter alignright alignjustify | " +
          "bullist numlist outdent indent | removeformat | help | image media table",
      }}
      
    />
  )
}
