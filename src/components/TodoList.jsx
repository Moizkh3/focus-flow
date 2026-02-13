import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
import { ClipboardList } from 'lucide-react';

const TodoList = ({ onEdit }) => {
    const todos = useSelector((state) => state.todo.todos);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-sm font-semibold text-slate-900 border-l-4 border-blue-600 pl-3">Active Tasks</h2>
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                    {todos.length} Total
                </span>
            </div>

            {todos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-300 border-2 border-dashed border-slate-100 rounded-[2.5rem]">
                    <ClipboardList size={48} className="mb-4 opacity-20" />
                    <p className="font-semibold">Your workspace is clear</p>
                    <p className="text-sm">Ready to focus on something new?</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {todos.map((todo) => (
                        <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TodoList;
