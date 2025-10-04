import { useState } from 'react';
import { X } from 'lucide-react';

type Role = 'employee' | 'manager' | 'admin';

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: { name: string; email: string; role: Role }) => void;
}

export default function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
  const [role, setRole] = useState<Role>('employee');
  const [email, setEmail] = useState('employee@example.com');
  const [password, setPassword] = useState('employee123'); // default password
  const [error, setError] = useState<string | null>(null);
  const DEFAULT_EMPLOYEE_PW = 'employee123';
  const DEFAULT_MANAGER_PW = 'manager123';
  const DEFAULT_ADMIN_PW = 'admin123';

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid =
      (role === 'employee' && password === DEFAULT_EMPLOYEE_PW) ||
      (role === 'manager' && password === DEFAULT_MANAGER_PW) ||
      (role === 'admin' && password === DEFAULT_ADMIN_PW);
    if (valid) {
      const name = role === 'employee' ? 'Ravi' : role === 'manager' ? 'Anita' : 'Sneha';
      onSuccess({ name, email, role });
      setError(null);
      onClose();
    } else {
      const hint = role === 'employee' ? 'employee123' : role === 'manager' ? 'manager123' : 'admin123';
      setError(`Invalid password. Hint: ${hint}`);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Login</h3>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => {
                const r = e.target.value as Role;
                setRole(r);
                // swap demo creds for convenience
                if (r === 'employee') {
                  setEmail('employee@example.com');
                  setPassword('employee123');
                } else if (r === 'manager') {
                  setEmail('manager@example.com');
                  setPassword('manager123');
                } else {
                  setEmail('admin@example.com');
                  setPassword('admin123');
                }
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@company.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Employee PW: employee123 • Manager PW: manager123 • Admin PW: admin123</p>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Continue
          </button>
          <div className="text-xs text-gray-500 text-center">Demo IDs: employee@example.com • manager@example.com • admin@example.com</div>
        </form>
      </div>
    </div>
  );
}
