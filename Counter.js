import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity } from 'react-native';
export default function Counter() {
    const [count, setCount] = useState(0);
    
    const handleIncrement = () => {
        setCount(count + 1);
    };
    
    const handleDecrement = () => {
        setCount(count - 1);
    };
    
    const handleReset = () => {
        setCount(0);
    };
    
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contador</Text>
            <Text style={styles.value}>{count}</Text>
            <TouchableOpacity
                style={styles.buttom}
                onPress={handleIncrement}
                >
                    <Text style={styles.buttomText}>Sumar</Text>
                </TouchableOpacity>
            
            <TouchableOpacity
                style={[styles.buttom, styles.buttomDanger]}
                onPress={handleDecrement}
                >
                    <Text style={styles.buttomText}>Restar</Text>
                </TouchableOpacity>
            
            <TouchableOpacity
                style={[styles.buttom, styles.buttomSecondary]}
                onPress={handleReset}
                >
                    <Text style={styles.buttomText}>Reiniciar</Text>
                </TouchableOpacity>
            
            <Text style={styles.hint}>Aquí veremos estado (useState).</Text>
        </View>
    );
}
const styles = StyleSheet.create({
container: { flex: 1, justifyContent: 'center', padding: 24 }, 
title: {fontSize: 24, fontWeight: "700", marginBottom: 12},
value: { fontSize: 48, fontWeight: "800", marginBottom: 8 }, 
hint: { fontSize: 14, opacity: 0.6 },


buttom: {
    marginTop:16,
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
},
buttomText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
},
buttomDanger: {
    backgroundColor: "#DC2626",
},
buttomSecondary: {
    backgroundColor: "#6B7280",
}
});