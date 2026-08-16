'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { LogIn, LayoutDashboard, Plus, Loader2, UserPlus, Menu } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { KanbanBoard } from '@/src/components/KanbanBoard';
import { CreateBoardModal } from '@/src/components/CreateBoardModal';
import { CreateUserModal } from '@/src/components/CreateUserModal';
import { getBoards, createBoard, createUser } from '@/src/lib/api';
import { Board } from '@/src/types';

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    if (result.error) setError(result.error);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-xl mb-6 mx-auto">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-2">Welcome to Kanban</h1>
        <p className="text-slate-500 text-center mb-8">Sign in to manage your tasks</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors flex justify-center items-center h-10"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

function MainApp() {
  const { user, token, logout } = useAuth();
  const queryClient = useQueryClient();

  const [activeBoard, setActiveBoard]         = useState<Board | null>(null);
  const [isSidebarOpen, setIsSidebarOpen]     = useState(true);
  const [showBoardModal, setShowBoardModal]   = useState(false);
  const [showUserModal, setShowUserModal]     = useState(false);

  // ── boards query ──────────────────────────────────────────────────────────
  const { data: boards = [], isLoading: boardsLoading } = useQuery({
    queryKey: ['boards'],
    queryFn:  () => getBoards(token!),
    enabled:  !!token,
    // Auto-select the first board when boards load for the first time
    select: (data) => {
      if (data.length > 0 && !activeBoard) {
        // Side effect in select is a known pattern for auto-selection
        setTimeout(() => setActiveBoard(a => a ?? data[0]), 0);
      }
      return data;
    },
  });

  // ── create board mutation ─────────────────────────────────────────────────
  const newBoardMutation = useMutation({
    mutationFn: (name: string) => createBoard(token!, name),
    onSuccess:  (newBoard) => {
      queryClient.invalidateQueries({ queryKey: ['boards'] });
      setActiveBoard(newBoard);
      setShowBoardModal(false);
    },
  });

  // ── create user mutation ──────────────────────────────────────────────────
const newUserMutation = useMutation({
  mutationFn: (userData: object) => createUser(token!, userData),
  onSuccess:  () => {
    queryClient.invalidateQueries({ queryKey: ['users'] });
    setShowUserModal(false);
  },
});

  return (
    <div className="h-screen bg-[#F3F4F6] flex font-sans text-gray-900 overflow-hidden">

      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className={`bg-[#0F172A] text-gray-300 flex flex-col border-r border-gray-800 shrink-0 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 shrink-0 bg-blue-600 rounded flex items-center justify-center font-bold text-white">K</div>
            {isSidebarOpen && <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">KanbanFlow</span>}
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {isSidebarOpen
            ? <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Workspaces</div>
            : <div className="h-4" />
          }

          {boardsLoading && <div className="px-3 py-2 text-gray-500 text-sm">Loading...</div>}

          {boards.map((board: Board) => (
            <button
              key={board._id}
              onClick={() => setActiveBoard(board)}
              title={board.name}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                activeBoard?._id === board._id
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              } ${!isSidebarOpen && 'justify-center px-0'}`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              {isSidebarOpen && <span className="truncate">{board.name}</span>}
            </button>
          ))}

          {user?.role === 'Admin' && (
            <div className="pt-6">
              {isSidebarOpen && <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Admin</div>}
              <button
                onClick={() => setShowBoardModal(true)}
                title="New Board"
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-gray-400 hover:bg-gray-800 hover:text-white ${!isSidebarOpen && 'justify-center px-0'}`}
              >
                <Plus className="w-4 h-4 shrink-0" />
                {isSidebarOpen && <span>New Board</span>}
              </button>
              <button
                onClick={() => setShowUserModal(true)}
                title="Create User"
                className={`w-full flex items-center gap-3 px-3 py-2 mt-1 rounded-md transition-colors text-gray-400 hover:bg-gray-800 hover:text-white ${!isSidebarOpen && 'justify-center px-0'}`}
              >
                <UserPlus className="w-4 h-4 shrink-0" />
                {isSidebarOpen && <span>Create User</span>}
              </button>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className={`flex items-center gap-3 bg-gray-800/50 p-3 rounded-lg border border-gray-700 ${!isSidebarOpen && 'justify-center px-2'}`}>
            <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold text-white shrink-0">
              {user?.email.substring(0, 2).toUpperCase()}
            </div>
            {isSidebarOpen && (
              <>
                <div className="overflow-hidden flex-1">
                  <div className="text-sm font-medium text-white truncate">{user?.role}</div>
                  <div className="text-xs text-blue-400 font-mono truncate">{user?.email}</div>
                </div>
                <button onClick={logout} className="text-gray-400 hover:text-white ml-auto" title="Sign Out">
                  <LogIn className="w-4 h-4 rotate-180" />
                </button>
              </>
            )}
          </div>
          {!isSidebarOpen && (
            <button onClick={logout} className="mt-4 w-full flex justify-center text-gray-400 hover:text-white" title="Sign Out">
              <LogIn className="w-4 h-4 rotate-180" />
            </button>
          )}
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F9FAFB]">
        {!activeBoard ? (
          <>
            <header className="h-16 bg-white border-b flex items-center px-4 shrink-0 gap-4">
              <button onClick={() => setIsSidebarOpen(s => !s)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-md">
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">Welcome</h2>
            </header>
            <div className="flex-1 flex items-center justify-center text-slate-500">
              Select or create a board to get started
            </div>
          </>
        ) : (
          <KanbanBoard
            key={activeBoard._id}
            board={activeBoard}
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={() => setIsSidebarOpen(s => !s)}
          />
        )}

        <footer className="h-12 bg-white border-t flex items-center justify-between px-8 text-xs text-gray-500 shrink-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Server: Online
            </div>
            <div className="flex items-center gap-2">
              Workspace: <span className="font-medium text-gray-700 italic">{activeBoard?.name ?? 'None'}</span>
            </div>
          </div>
          <span className="text-blue-600 uppercase tracking-widest font-bold">v2.0.0</span>
        </footer>
      </main>

      {/* ── Modals (no more prompt()!) ────────────────────────────────── */}
      {showBoardModal && (
        <CreateBoardModal
          onClose={() => setShowBoardModal(false)}
          onSubmit={(name) => newBoardMutation.mutate(name)}
          isLoading={newBoardMutation.isPending}
        />
      )}
      {showUserModal && (
        <CreateUserModal
          onClose={() => setShowUserModal(false)}
          onSubmit={(data) => newUserMutation.mutate(data)}
          isLoading={newUserMutation.isPending}
        />
      )}
    </div>
  );
}

// ─── Shell — routes to login or main app ──────────────────────────────────────

export function AppShell() {
  const { user } = useAuth();
  return user ? <MainApp /> : <LoginScreen />;
}
