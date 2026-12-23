import { useState } from "react";

export function useSignupForm() {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmpassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
  }

  return { error, handleSubmit };
}
