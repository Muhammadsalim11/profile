"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("profile");

    if (data) {
      setProfile(JSON.parse(data));
    }
  }, []);

  if (!profile) {
    return <h1>Profile not found</h1>;
  }

  return (
  <main>
    <h1>Profile Page</h1>

    <div className="profile">
      <img
        src={profile.photo}
        alt="Profile"
      />

      <h2>
        {profile.firstName} {profile.lastName}
      </h2>

      <p>
        <b>Возраст:</b> {profile.age}
      </p>

      <p>
        <b>IT курс:</b> {profile.course}
      </p>

      <p>
        <b>Телефон:</b> {profile.phone}
      </p>

      <p>
        <b>Пароль:</b> {profile.password}
      </p>
    </div>
  </main>
)
}