import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Todo } from '../hooks/useTodos';


interface Props {
item: Todo;
toggleTask: (id: string) => void;
removeTask: (id: string) => void;
}


export default function TaskRow({ item, toggleTask, removeTask }: Props) {
return (
<View style={styles.taskRow}>

<TouchableOpacity style={styles.textContainer} onPress={() => toggleTask(item.id)}>
<Text style={[styles.taskText, item.done && styles.taskDone]}>
{item.text}
</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.deleteButton} onPress={() => removeTask(item.id)}>
<Text style={styles.deleteButtonText}>X</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
taskRow: {
paddingVertical: 12,
borderBottomWidth: 1,
borderColor: '#ddd',
},
textContainer: {
flex: 1,
},
taskText: {
fontSize: 18,
},
taskDone: {
textDecorationLine: 'line-through',
color: 'gray',
},
deleteButton: {
position: 'absolute',
right: 0,
},
deleteButtonText: {
color: 'red',
fontSize: 18,
fontWeight: 'bold',
},
});