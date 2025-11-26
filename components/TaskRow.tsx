import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';


interface Task {
id: string;
text: string;
done: boolean;
}


interface Props {
item: Task;
toggleTask: (id: string) => void;
}


export default function TaskRow({ item, toggleTask }: Props) {
return (
<TouchableOpacity onPress={() => toggleTask(item.id)}>
<View style={styles.taskRow}>
<Text style={[styles.taskText, item.done && styles.taskDone]}>
{item.text}
</Text>
</View>
</TouchableOpacity>
);
}


const styles = StyleSheet.create({
taskRow: {
paddingVertical: 12,
borderBottomWidth: 1,
borderColor: '#ddd',
},
taskText: {
fontSize: 18,
},
taskDone: {
textDecorationLine: 'line-through',
color: 'gray',
},
});