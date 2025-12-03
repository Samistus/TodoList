import { useReducer, useState } from 'react';


export interface Todo {
id: string;
text: string;
done: boolean;
}


type Action =
| { type: 'ADD'; text: string }
| { type: 'REMOVE'; id: string }
| { type: 'TOGGLE'; id: string };


function todoReducer(state: Todo[], action: Action): Todo[] {
switch (action.type) {
case 'ADD':
return [...state, { id: Date.now().toString(), text: action.text, done: false }];
case 'TOGGLE':
return state.map(t => (t.id === action.id ? { ...t, done: !t.done } : t));
case 'REMOVE':
return state.filter(t => t.id !== action.id);
default:
return state;
}
}


export function useTodos() {
const [state, dispatch] = useReducer(todoReducer, []);
const [input, setInput] = useState('');


const addTodo = () => {
if (!input.trim()) return;
dispatch({ type: 'ADD', text: input.trim() });
setInput('');
};


const toggleTodo = (id: string) => {
dispatch({ type: 'TOGGLE', id });
};

const removeTodo = (id: string) => {
dispatch({ type: 'REMOVE', id });
};

return {state,input,setInput,addTodo,toggleTodo,removeTodo,};
}