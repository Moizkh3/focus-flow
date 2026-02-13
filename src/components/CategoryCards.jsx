import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Briefcase, Dumbbell, ShoppingBag } from 'lucide-react';

const CategoryCard = ({ title, count, icon: Icon, bgColor, iconColor, shadowColor }) => (
    <div
        className={`p-6 rounded-3xl ${bgColor} flex flex-col gap-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 shadow-2xl`}
        style={{ boxShadow: `0 25px 50px -12px ${shadowColor}` }}
    >
        <div className={`p-2.5 rounded-full bg-white w-fit ${iconColor} shadow-sm`}>
            <Icon size={24} />
        </div>
        <div className="flex justify-between items-end">
            <span className="font-semibold text-slate-800 text-lg">{title}</span>
            <span className="text-2xl font-bold text-slate-800">{count}</span>
        </div>
    </div>
);

const CategoryCards = () => {
    const todos = useSelector((state) => state.todo.todos);

    const getCount = (cat) => todos.filter(t => t.category === cat).length;

    const categories = [
        { title: 'Project', count: getCount('Project'), icon: Box, bgColor: 'bg-[#c3d1ff]', iconColor: 'text-indigo-600', shadowColor: 'rgba(79, 70, 229, 0.45)' },
        { title: 'Work', count: getCount('Work'), icon: Briefcase, bgColor: 'bg-[#d1f4e6]', iconColor: 'text-emerald-600', shadowColor: 'rgba(5, 150, 105, 0.45)' },
        { title: 'Daily Tasks', count: getCount('Daily Tasks'), icon: Dumbbell, bgColor: 'bg-[#eccdff]', iconColor: 'text-purple-600', shadowColor: 'rgba(124, 58, 237, 0.45)' },
        { title: 'Groceries', count: getCount('Groceries'), icon: ShoppingBag, bgColor: 'bg-[#ffe7b3]', iconColor: 'text-amber-600', shadowColor: 'rgba(217, 119, 6, 0.45)' },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {categories.map((cat, i) => (
                <CategoryCard key={i} {...cat} />
            ))}
        </div>
    );
};

export default CategoryCards;
