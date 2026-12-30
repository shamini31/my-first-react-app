import React from 'react';
import './Register.css';

function Register() {
  const handleRegister = (e) => {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password.length < 8) {
      alert('Password must contain at least 8 characters');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    alert('Registration form validated successfully!');
  };

  return (
    <div className="register-container">
      <h2>User Registration</h2>

      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Enter Name" required />
        <input type="email" placeholder="Enter Email" required />
        <input type="password" name="password" placeholder="Enter Password" required />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;