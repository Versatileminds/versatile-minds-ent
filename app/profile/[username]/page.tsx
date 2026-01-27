import React from "react"
import ProfileView from "../../../components/ProfileView"

export default function ProfilePage({ params }: { params: { username: string } }) {
  const username = params.username
  return (
    <div className="p-8">
      <ProfileView username={username} />
    </div>
  )
}
