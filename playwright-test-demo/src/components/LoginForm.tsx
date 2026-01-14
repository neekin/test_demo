import { useState } from 'react'

interface LoginFormProps {
  onLogin: (username: string, email: string) => void
}

/**
 * Login Form Component
 * A simple and stable component suitable for Solution 1: Template-based rapid script writing
 * 
 * Features:
 * - Simple form structure
 * - Fixed CSS selectors (data-testid)
 * - Clear user interaction flow
 */
function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simple form validation
    if (!username.trim()) {
      setError('Please enter username')
      return
    }
    
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    setError('')
    onLogin(username, email)
  }

  return (
    <div className="card" data-testid="login-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            data-testid="username-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            data-testid="email-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
          />
        </div>

        {error && (
          <div className="error-message" data-testid="error-message">
            {error}
          </div>
        )}

        <button type="submit" data-testid="login-button">
          Login
        </button>
      </form>
    </div>
  )
}

export default LoginForm
