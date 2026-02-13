import React, { useState } from 'react';
import CategoryCards from './components/CategoryCards';
import TodoList from './components/TodoList';
import AddTodoModal from './components/AddTodoModal';
import { Layout, Plus } from 'lucide-react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-[#f8faff] font-sans pt-4 md:pt-8 flex items-start justify-center overflow-x-hidden">
      <div className="w-full max-w-5xl bg-transparent md:bg-white/40 md:backdrop-blur-xl md:rounded-[3.5rem] p-6 md:p-12 border-none md:border md:border-white/60 md:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] md:scale-95 lg:scale-90 transition-transform duration-500 origin-top">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl shadow-sm border border-indigo-100">
              <Layout size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-900 tracking-tight">FocusFlow</h1>
              <p className="text-slate-400 font-medium">Streamlined objective management.</p>
            </div>
          </div>

          <button
            onClick={() => {
              setEditingTodo(null);
              setIsModalOpen(true);
            }}
            className="hidden md:flex bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-semibold px-8 py-4 rounded-2xl shadow-sm border border-indigo-100 transition-all active:scale-95 items-center gap-2 text-lg group"
          >
            <Plus size={24} className="group-hover:rotate-90 transition-transform" />
            Create Task
          </button>
        </header>

        <main>
          {/* Overview Cards (The 4 drawers UI) */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-xl font-semibold text-slate-800">Workspace Activity</h2>
            </div>
            <CategoryCards />

            {/* Mobile-only Create Task Button */}
            <div className="md:hidden mt-8">
              <button
                onClick={() => {
                  setEditingTodo(null);
                  setIsModalOpen(true);
                }}
                className="w-full bg-indigo-50 active:bg-indigo-100 text-indigo-600 font-semibold py-5 rounded-[2rem] shadow-sm border border-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-3 text-lg"
              >
                <Plus size={24} />
                Create New Task
              </button>
            </div>
          </section>

          {/* Task List */}
          <section className="bg-white/80 rounded-[3.5rem] p-8 lg:p-12 border border-slate-100 shadow-soft">
            <TodoList onEdit={handleEdit} />
          </section>
        </main>

        <footer className="mt-12 text-center text-slate-300 text-sm font-medium">
          &copy; {new Date().getFullYear()} FocusFlow Productivity
        </footer>
      </div>

      {/* Unified Add/Edit Modal */}
      <AddTodoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editingTodo={editingTodo}
      />
    </div>
  );
}

export default App;
