"use client"
import axios from 'axios';
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const page = () => {
  const { id } = useParams();
  const [article, setArticle] = useState({})
  useEffect(() => {
    axios.get(`http://localhost:8080/product/${id}`)
      .then(res => setArticle(res.data.data))
      .catch(err => toast.error(err || "error fetching data"))
  }, [id])
  return (
      <div dangerouslySetInnerHTML={{ __html: article.content }} className='w-full min-h-screen overflow-auto'></div>
  )
}

export default page