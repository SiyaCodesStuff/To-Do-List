
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const TaskItem = ({ task, onDelete }) => {
  return (
    <View style={styles.taskContainer}>
      <Text style={styles.taskText}>{task.text}</Text>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(task.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginVertical: 6,
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
  },
  taskText: {
    fontSize: 16,
    color: "#333",
  },
  deleteBtn: {
    backgroundColor: "#e63946",
    padding: 6,
    borderRadius: 6,
  },
  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default TaskItem;
