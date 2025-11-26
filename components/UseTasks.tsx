import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


interface Task {
id: string;
text: string;
done: boolean;
}


export function useTasks() {
const [tasks, setTasks] = useState<Task[]>([]);
const [input, setInput] = useState('');


useEffect(() => {
loadTasks();
}, []);


useEffect(() => {
saveTasks();
}, [tasks]);


const loadTasks = async () => {
const json = await AsyncStorage.getItem('tasks');
if (json) setTasks(JSON.parse(json));
};


const saveTasks = async () => {
await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
};


const addTask = () => {
if (!input.trim()) return;
setTasks([...tasks, { id: Date.now().toString(), text: input.trim(), done: false }]);
setInput('');
};


const toggleTask = (id: string) => {
setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
};


return { tasks, input, setInput, addTask, toggleTask };
}