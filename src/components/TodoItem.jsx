import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../slice/todoSlice';
import { Trash2, Pencil, Check } from 'lucide-react';

const TodoItem = ({ todo, onEdit }) => {
    const dispatch = useDispatch();

    return (
        <div
            className={`flex items-center gap-4 p-5 rounded-3xl border transition-all duration-300 ${todo.completed
                ? 'bg-emerald-50 border-emerald-100 shadow-sm'
                : 'bg-white border-slate-100 shadow-soft hover:border-slate-200'
                }`}
        >
            <button
                onClick={() => dispatch(toggleTodo(todo.id))}
                className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${todo.completed
                    ? 'bg-emerald-500 border-emerald-500 animate-check'
                    : 'border-slate-300 hover:border-blue-400'
                    }`}
            >
                {todo.completed && <Check size={18} className="text-white" />}
            </button>

            <div className="flex-1">
                <h3 className={`font-semibold text-slate-800 text-lg transition-all ${todo.completed ? 'line-through text-emerald-700/50' : ''
                    }`}>
                    {todo.text}
                </h3>
                <p className={`text-[11px] font-semibold ${todo.completed ? 'text-emerald-400' : 'text-slate-400'
                    }`}>
                    {todo.category}
                </p>
            </div>

            <div className="flex items-center gap-1">
                <button
                    onClick={() => onEdit(todo)}
                    className="p-2.5 text-blue-600 bg-blue-50/50 hover:bg-blue-50 rounded-xl transition-all"
                >
                    <Pencil size={20} />
                </button>
                <button
                    onClick={() => dispatch(deleteTodo(todo.id))}
                    className="p-2.5 text-rose-600 bg-rose-50/50 hover:bg-rose-50 rounded-xl transition-all"
                >
                    <Trash2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default TodoItem;
