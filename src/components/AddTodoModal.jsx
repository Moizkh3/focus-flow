import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo, editTodo } from '../slice/todoSlice';
import { X } from 'lucide-react';

const AddTodoModal = ({ isOpen, onClose, editingTodo }) => {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('');
    const dispatch = useDispatch();

    useEffect(() => {
        if (editingTodo) {
            setText(editingTodo.text);
            setCategory(editingTodo.category);
        } else {
            setText('');
            setCategory('');
        }
    }, [editingTodo, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && category) {
            if (editingTodo) {
                dispatch(editTodo({ id: editingTodo.id, text, category }));
            } else {
                dispatch(addTodo({ text, category }));
            }
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-slate-800">
                        {editingTodo ? 'Edit Task' : 'Add New Task'}
                    </h2>
                    <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-2">Task Name</label>
                        <input
                            autoFocus
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="e.g., Update project docs"
                            className="w-full text-lg font-medium p-0 border-none focus:ring-0 placeholder:text-slate-200 text-slate-800"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-3">Select Category</label>
                        <div className="grid grid-cols-2 gap-3">
                            {['Project', 'Work', 'Daily Tasks', 'Groceries'].map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    className={`px-4 py-3 rounded-2xl text-sm font-semibold transition-all border-2 ${category === cat
                                        ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm'
                                        : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!text.trim() || !category}
                        className="w-full bg-indigo-50 hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed text-indigo-600 font-semibold py-5 rounded-3xl shadow-sm border border-indigo-100 transition-all active:scale-95 mt-2 text-lg"
                    >
                        {editingTodo ? 'Update Task' : 'Create Task'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTodoModal;
