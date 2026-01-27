"use client"
import React, { useState } from "react"
import { connectWallet, shortAddress } from "../lib/web3"

export default function WalletConnect() {
  const [address, setAddress] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onConnect() {
    try {
      const res = await connectWallet()
      setAddress(res.address)
      setError(null)
    } catch (e: any) {
      setError(e.message || String(e))
    }
  }

  return (
    <div className="p-4 bg-gray-50 rounded-md">
      {address ? (
        <div className="text-sm">Connected: {shortAddress(address)}</div>
      ) : (
        <button onClick={onConnect} className="px-3 py-1 bg-blue-600 text-white rounded">
          Connect Wallet
        </button>
      )}
      {error && <div className="text-xs text-red-600 mt-2">{error}</div>}
    </div>
  )
}
