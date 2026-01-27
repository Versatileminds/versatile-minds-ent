import React from "react"
import MessagesView from "../../components/MessagesView"

export default function MessagesPage({ searchParams }: { searchParams?: { to?: string } }) {
  const initialTo = searchParams?.to || ''
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Messages</h2>
      <MessagesView initialTo={initialTo} />
    </div>
  )
}
