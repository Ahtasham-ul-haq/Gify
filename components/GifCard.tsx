import React from 'react'

const GifCard = ({gif}: {gif: any}) => {
  return (
    <div key={gif.id} className="rounded overflow-hidden shadow">
              <img
                src={gif.images.fixed_height.url}
                alt={gif.title}
                className="w-full object-cover"
              />
              <div className="p-2 text-sm">
                <p className="font-semibold">{gif.title || "Untitled"}</p>
                <p className="text-gray-500">Rating: {gif.rating.toUpperCase()}</p>
              </div>
    </div>
  )
}

export default GifCard