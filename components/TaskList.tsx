import React from 'react';
import { FlatList } from 'react-native';
import TaskRow from './TaskRow';
import { Todo } from '../hooks/useTodos';


interface Props {
tasks: Todo[];
toggleTask: (id: string) => void;
removeTask: (id: string) => void;   
}


export default function TaskList({ tasks, toggleTask, removeTask }: Props) {
return (
<FlatList
data={tasks}
keyExtractor={item => item.id}
renderItem={({ item }) => 
<TaskRow item={item}
toggleTask={toggleTask}
removeTask={removeTask}
/>}
/>
);
}