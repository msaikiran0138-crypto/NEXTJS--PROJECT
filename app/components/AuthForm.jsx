"use client";
 
import { useState } from "react";
import InputField from "./InputField";
import Button from "./Button";
 
export default function AuthForm({ title, type }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
 
  function handleSubmit(e) {
    e.preventDefault();
    alert(`${type} successful for ${form.email}`);
  }
 
  return (
    <div className="auth-container">
      <h2 className="auth-title">{title}</h2>
 
      <form onSubmit={handleSubmit}>
        {type === "register" && (
          <InputField
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        )}
 
        <InputField
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
 
        <InputField
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
 
        <Button label={type === "login" ? "Login" : "Register"} />
      </form>
    </div>
  );
}
 
 