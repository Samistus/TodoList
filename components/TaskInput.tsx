import React from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';


interface Props {
input: string;
setInput: (text: string) => void;
addTask: () => void;
}


export default function TaskInput({ input, setInput, addTask }: Props) {
return (
<View style={styles.inputRow}>
<TextInput
style={styles.input}
placeholder="New task"
value={input}
onChangeText={setInput}
/>
<Button title="Save" onPress={addTask} />
</View>
);
}


const styles = StyleSheet.create({
inputRow: { flexDirection: 'row', marginBottom: 20 },
input: {
flex: 1,
borderWidth: 1,
borderColor: '#ccc',
padding: 10,
marginRight: 10,
borderRadius: 5,
},
});