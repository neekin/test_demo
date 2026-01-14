import { useState } from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import UserCard from './components/UserCard'
import ProductList from './components/ProductList'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userData, setUserData] = useState<{ username: string; email: string } | null>(null)

  const handleLogin = (username: string, email: string) => {
    setUserData({ username, email })
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setUserData(null)
    setIsLoggedIn(false)
  }

  return (
    <div className="container">
      <h1>Playwright Test Automation Demo</h1>
      <p>This project demonstrates two testing approaches mentioned in the report</p>

      {!isLoggedIn ? (
        <>
          <h2>Solution 1: Simple Login Form</h2>
          <p>A simple, stable form suitable for template-based rapid script writing</p>
          <LoginForm onLogin={handleLogin} />
        </>
      ) : (
        <>
          <h2>Welcome Back!</h2>
          <UserCard user={userData!} onLogout={handleLogout} />
          
          <h2>Solution 2: Complex Product List</h2>
          <p>This component contains multiple interaction states, suitable for systematic testing generation</p>
          <ProductList />
        </>
      )}
    </div>
  )
}

export default App

