import { useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import { api, type User } from '../../lib/api';

const HomePage = () => {
    const { token } = useAuth();
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        if (!token) return;


        api.getUsers(token)
            .then(setUsers)
            .catch((err) => console.error('Failed to load users:', err));
    }, [token]);

    return (
        <div>
            <h1>Home Page</h1>

            <div>
                <h2>Total Users</h2>
                <p>{users.length}</p>
            </div>
        </div>
    );
};

export default HomePage;