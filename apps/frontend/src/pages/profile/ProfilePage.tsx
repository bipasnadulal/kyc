import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

export function ProfilePage() {
    const { logout } = useAuth();
    return (
        <div className="page-actions">
            <Link className="btn" to="/change-password">
                Change password
            </Link>
            <button className="btn" onClick={logout}>
                Log out
            </button>
        </div>
    )
}