'use client'

import { useState } from 'react'
import { gallery } from '@/lib/content'
import Image from 'next/image'

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {gallery.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(img.src)}
            className="relative h-40 rounded-lg overflow-hidden hover:translate-y-[-3px] transition border border-red-900/30 hover:border-red-600"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Enlarged"
            className="max-w-full max-h-screen rounded-lg border-2 border-red-600"
          />
        </div>
      )}
    </>
  )
}
