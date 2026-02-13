import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: []
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const { text, category } = action.payload;
            const todo = {
                id: nanoid(),
                text,
                completed: false,
                category: category || 'Project'
            };
            state.todos.push(todo);
        },
        editTodo: (state, action) => {
            const { id, text, category } = action.payload;
            const todo = state.todos.find(todo => todo.id === id);
            if (todo) {
                todo.text = text;
                todo.category = category;
            }
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
        }
    }
});

export const { addTodo, editTodo, toggleTodo, deleteTodo } = todoSlice.actions;

export default todoSlice.reducer;
