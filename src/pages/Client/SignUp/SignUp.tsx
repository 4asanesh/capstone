import React, { useState } from "react";
import "./SignUp.css";

type Props = {
  onContinue: (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => void;
};

export default function CreateAccount({ onContinue }: Props) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const isValid =
    form.firstName &&
    form.lastName &&
    form.email &&
    form.password.length >= 6;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="ca-container">
      <div className="ca-content">
        <h2 className="ca-title">
          Create an account to save your matches and message coaches
        </h2>

        <input
          className="ca-input"
          placeholder="First Name"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
        />

        <input
          className="ca-input"
          placeholder="Last Name"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
        />

        <input
          className="ca-input"
          placeholder="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="ca-input"
          placeholder="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <button
          className="ca-button"
          disabled={!isValid}
          onClick={() => onContinue(form)}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
