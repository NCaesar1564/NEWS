import React from 'react'

export const Card = ({ nameCard, slug, className }) => {
    return (
        <a className={`border px-4 py-2 rounded-xl font-semibold text-white hover:shadow-lg ${className}`} href={slug}>{nameCard}</a>
    )
}
