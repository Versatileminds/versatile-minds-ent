'use client'

import { useState } from 'react'

export function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const [cartItems, setCartItems] = useState<Array<{id: string; title: string; price: number; qty: number}>>([])

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0)

  return (
    <>
      <div className={`fixed top-20 right-4 w-80 bg-gray-950 border border-red-900/30 rounded-2xl p-4 z-40 transition-all ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Cart</h3>
          <button onClick={() => setIsOpen(false)} className="button ghost text-xs">Close</button>
        </div>

        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-gray-400 text-sm">Your cart is empty</p>
          ) : (
            cartItems.map((item, i) => (
              <div key={i} className="flex justify-between items-center pb-3 border-b border-gray-800">
                <div>
                  <div className="text-sm font-bold">{item.title}</div>
                  <div className="text-xs text-gray-400">Qty: {item.qty}</div>
                </div>
                <div>${(item.price * item.qty).toFixed(2)}</div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-between items-center font-bold mb-4 text-lg">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button className="button full">Proceed to checkout</button>
        <p className="text-xs text-gray-400 mt-2">Hook to Shopify, Stripe, or your cart backend.</p>
      </div>
    </>
  )
}
