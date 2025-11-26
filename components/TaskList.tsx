import React from 'react';
import { FlatList } from 'react-native';
import TaskRow from './TaskRow';


interface Task {
id: string;
text: string;
done: boolean;
}


interface Props {
tasks: Task[];
toggleTask: (id: string) => void;
}


export default function TaskList({ tasks, toggleTask }: Props) {
return (
<FlatList
data={tasks}
keyExtractor={item => item.id}
renderItem={({ item }) => (
<TaskRow item={item} toggleTask={toggleTask} />
)}
/>
);
}