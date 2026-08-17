"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [form, setForm] = useState({
    photo: "",
    firstName: "",
    lastName: "",
    age: "",
    course: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("profile", JSON.stringify(form));

    router.push("/profile");
  };

  return (
    <main>
      <h1>Create Profile</h1>

      <form onSubmit={handleSubmit}>
        {/* Ссылка на фотографию */}
        <input
          type="text"
          name="photo"
          placeholder="Ссылка на фотографию"
          value={form.photo}
          onChange={handleChange}
        />

        <input
          type="text"
          name="firstName"
          placeholder="Имя"
          value={form.firstName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="lastName"
          placeholder="Фамилия"
          value={form.lastName}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Возраст"
          value={form.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="IT курс"
          value={form.course}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Номер телефона"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Пароль"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit">Save</button>
      </form>
    </main>
  );
}
