import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Upgrade() {
  const [tenant, setTenant] = useState(null);
  const [user, setUser] = useState(null);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const res = await fetch('/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setUser(data.user);
    setTenant(data.tenant);
  };

  const handleUpgrade = async () => {
    if (user?.role !== 'admin') {
      alert('Only admins can upgrade the plan.');
      return;
    }

    await fetch(`/tenants/${tenant.slug}/upgrade`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });

    alert('Upgrade successful!');
    navigate('/notes');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Upgrade Plan</h2>
      <p>Current Plan: {tenant?.plan}</p>
      {user?.role === 'admin' ? (
        <button onClick={handleUpgrade}>Upgrade to Pro</button>
      ) : (
        <p>You must be an admin to upgrade the plan.</p>
      )}
    </div>
  );
}

export default Upgrade;
