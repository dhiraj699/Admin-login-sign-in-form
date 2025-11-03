import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const IconWrapper = ({ children }) => <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">{children}</span>;
const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const LockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>;

function FormInput({ id, label, type, name, value, onChange, icon, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {label}
      </label>
      <div className="relative rounded-md shadow-sm">
        <IconWrapper>{icon}</IconWrapper>
        <input
          type={type}
          name={name}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="block w-full py-3 pr-3 pl-10 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out bg-white dark:bg-gray-700 dark:text-white"
        />
      </div>
    </div>
  );
}


function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function submitHandler(event) {
    event.preventDefault();
    console.log("Sign In Data Submitted:");
    console.log({
      email,
      password
    });
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 flex items-center justify-center transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 sm:p-10 rounded-2xl shadow-2xl max-w-md w-full">
        <form onSubmit={submitHandler} className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
              Hospital Admin Sign In
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Secure access for hospital staff
            </p>
          </div>
          
          <FormInput
            id="email"
            label="Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            icon={<MailIcon />}
          />
          <FormInput
            id="password"
            label="Password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
            icon={<LockIcon />}
          />

          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-xl shadow-lg text-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 ease-in-out transform hover:scale-105 dark:focus:ring-offset-gray-800"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
