import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { useTasks } from './components/UseTasks';


export default function App() {
const { tasks, input, setInput, addTask, toggleTask } = useTasks();


return (
<View style={styles.container}>
<Text style={styles.header}>Todo List</Text>
<TaskInput input={input} setInput={setInput} addTask={addTask} />
<TaskList tasks={tasks} toggleTask={toggleTask} />
</View>
);
}


const styles = StyleSheet.create({
container: {
  flex: 1,
  padding: 20,
  marginTop: 40,
  backgroundColor: '#ffffff'
 },
header: { fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
});

