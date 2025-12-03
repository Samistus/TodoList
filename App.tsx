import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { useTodos } from './hooks/useTodos';


export default function App() {
const { state, input, setInput, addTodo, toggleTodo, removeTodo } = useTodos();

return (
<View style={styles.container}>
<Text style={styles.header}>Todo List (useReducer)</Text>
<TaskInput input={input} setInput={setInput} addTask={addTodo} />
<TaskList tasks={state} toggleTask={toggleTodo} removeTask={removeTodo} />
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

