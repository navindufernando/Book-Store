import React, { useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [message, setMessage] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { registerUser, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await registerUser(data.email, data.password);
      alert('Registration successful!');
      navigate('/login');
    } catch (error) {
      setMessage('Registration failed! Please try again.');
      console.error(error);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      alert('Registration successful!');
      navigate('/');
    } catch (error) {
      setMessage('Google sign-in failed!');
      console.error(error);
    }
  };

  return (
    <div className="min-h-[calc(100vh-120px)] flex justify-center items-center bg-gradient-to-br from-blue-100 to-amber-100">
      <div className="w-full max-w-md mx-auto bg-white shadow-2xl rounded-xl p-8 transform transition-all duration-300 hover:scale-105">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center font-montserrat">Please Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-gray-600 text-sm font-semibold mb-2 font-nunito" htmlFor="email">
              Email
            </label>
            <input
              {...register('email', { required: true })}
              type="email"
              name="email"
              id="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-gray-600 text-sm font-semibold mb-2 font-nunito" htmlFor="password">
              Password
            </label>
            <input
              {...register('password', { required: true })}
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 bg-gray-50"
            />
          </div>
          {message && <p className="text-red-500 text-sm italic text-center font-nunito">{message}</p>}
          <div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold py-3 rounded-lg hover:from-blue-700 hover:to-blue-900 transition-all duration-200 transform hover:scale-105 font-nunito">
              Register
            </button>
          </div>
        </form>
        <p className="text-center font-medium mt-6 text-sm font-nunito">
          Have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">
            Login
          </Link>
        </p>
        <div className="mt-6">
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 bg-blue-800 text-white font-semibold py-3 rounded-lg hover:bg-blue-900 transition-all duration-200 transform hover:scale-105 font-nunito"
          >
            <FaGoogle />
            Sign in with Google
          </button>
        </div>
        <p className="mt-6 text-center text-gray-400 text-xs font-nunito">©2025 Book Store. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Register;