import React, { useContext } from 'react';
import useForm from '../hooks/useForm';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const { auth, login } = useContext(AuthContext);
  const [formValues, handleChange] = useForm({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formValues.username);
  };

  if (auth.user)
    return (
      <p>
        Logged in as: {auth.user}{' '}
        <button onClick={() => login(null)}>Logout</button>
      </p>
    );

  return (
    <form
      onSubmit={handleSubmit}
      style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}
    >
      <h2>Login</h2>
      <input
        type="text"
        name="username"
        value={formValues.username}
        onChange={handleChange}
        placeholder="Username"
        required
        style={{ marginBottom: '10px', padding: '8px', width: '200px' }}
      />
      <br />
      <input
        type="password"
        name="password"
        value={formValues.password}
        onChange={handleChange}
        placeholder="Password"
        required
        style={{ marginBottom: '10px', padding: '8px', width: '200px' }}
      />
      <br />
      <button type="submit">Login</button>
    </form>
  );
}
