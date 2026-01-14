interface UserCardProps {
  user: {
    username: string
    email: string
  }
  onLogout: () => void
}

/**
 * User Card Component
 * Displays user information after login
 */
function UserCard({ user, onLogout }: UserCardProps) {
  return (
    <div className="card" data-testid="user-card">
      <div className="user-info">
        <h3>User Information</h3>
        <p data-testid="user-username">Username: {user.username}</p>
        <p data-testid="user-email">Email: {user.email}</p>
      </div>
      <button onClick={onLogout} data-testid="logout-button">
        Logout
      </button>
    </div>
  )
}

export default UserCard
