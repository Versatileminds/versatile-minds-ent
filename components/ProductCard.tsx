import { Product, MerchProduct } from '@/lib/products'

export function MusicProductCard({ product }: { product: Product }) {
  return (
    <div className="card">
      {product.preorder && (
        <div className="absolute top-3 right-3">
          <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">Preorder</span>
        </div>
      )}
      <h3 className="text-lg font-bold mb-2">{product.title}</h3>
      {product.artist && <div className="text-gray-400 text-sm mb-2">{product.artist}</div>}
      <span className="tag text-xs mb-3">{product.type}</span>
      <div className="text-2xl font-bold mb-4">${product.price.toFixed(2)}</div>
      <div className="flex gap-2">
        <button className="button text-sm flex-1">Add to cart</button>
        <button className="button ghost text-sm flex-1">Wishlist</button>
      </div>
    </div>
  )
}

export function MerchProductCard({ product }: { product: MerchProduct }) {
  return (
    <div className="card">
      {product.preorder && (
        <div className="absolute top-3 right-3">
          <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">Preorder</span>
        </div>
      )}
      <h3 className="text-lg font-bold mb-2">{product.title}</h3>
      <div className="text-2xl font-bold mb-4">${product.price.toFixed(2)}</div>

      {product.colors && product.colors.length > 0 && (
        <div className="mb-3">
          <label className="text-xs text-gray-400 block mb-1">Color</label>
          <select className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm">
            {product.colors.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      )}

      {product.sizes && product.sizes.length > 0 && (
        <div className="mb-4">
          <label className="text-xs text-gray-400 block mb-1">Size</label>
          <select className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white text-sm">
            {product.sizes.map(s => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      )}

      <div className="flex gap-2">
        <button className="button text-sm flex-1">Add to cart</button>
        <button className="button ghost text-sm flex-1">Wishlist</button>
      </div>
    </div>
  )
}
