import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  Pressable,
  Modal,
  Image,
  Alert,
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState(
    [
      { id: "1", text: "Finish React Native assignment" },
      { id: "2", text: "Study for class" },
    ].sort((a, b) => a.text.toLowerCase().localeCompare(b.text.toLowerCase()))
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [enteredTask, setEnteredTask] = useState("");
  const [taskToDelete, setTaskToDelete] = useState(null);

  const addTask = () => {
    if (enteredTask.trim().length === 0) {
      Alert.alert("Invalid Task", "Please enter a task before saving.");
      return;
    }

    setTasks((currentTasks) => {
      const updatedTasks = [
        ...currentTasks,
        { id: Math.random().toString(), text: enteredTask.trim() },
      ];

      return updatedTasks.sort((a, b) =>
        a.text.toLowerCase().localeCompare(b.text.toLowerCase())
      );
    });

    setEnteredTask("");
    setModalVisible(false);
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => {
      return currentTasks.filter((task) => task.id !== id);
    });
  };

  const confirmDeleteTask = () => {
    if (taskToDelete) {
      deleteTask(taskToDelete.id);
      setTaskToDelete(null);
      setDeleteModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/ou-logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>OU Student To-Do List</Text>

      <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>Add New Task</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item.text}</Text>

            <Pressable
              style={styles.deleteButton}
              onPress={() => {
                setTaskToDelete(item);
                setDeleteModalVisible(true);
              }}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </Pressable>
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add a New Task</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter task..."
              value={enteredTask}
              onChangeText={setEnteredTask}
            />

            <View style={styles.modalButtons}>
              <Pressable style={styles.saveButton} onPress={addTask}>
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setEnteredTask("");
                  setModalVisible(false);
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={deleteModalVisible} animationType="fade" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Delete Task?</Text>

            <Text style={styles.confirmText}>
              Are you sure you want to delete this task?
            </Text>

            <Text style={styles.taskPreview}>
              {taskToDelete ? taskToDelete.text : ""}
            </Text>

            <View style={styles.modalButtons}>
              <Pressable
                style={styles.deleteConfirmButton}
                onPress={confirmDeleteTask}
              >
                <Text style={styles.buttonText}>Yes, Delete</Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setTaskToDelete(null);
                  setDeleteModalVisible(false);
                }}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#841617",
  },
  logo: {
    width: 150,
    height: 95,
    alignSelf: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 20,
  },
  addButton: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  addButtonText: {
    color: "#841617",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  taskItem: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  deleteButton: {
    backgroundColor: "#333",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginLeft: 10,
  },
  deleteButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "white",
    width: "85%",
    padding: 25,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#841617",
    textAlign: "center",
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#841617",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  confirmText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 10,
  },
  taskPreview: {
    fontSize: 16,
    color: "#841617",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  saveButton: {
    backgroundColor: "#841617",
    padding: 12,
    borderRadius: 8,
    width: "48%",
  },
  deleteConfirmButton: {
    backgroundColor: "#B22222",
    padding: 12,
    borderRadius: 8,
    width: "48%",
  },
  cancelButton: {
    backgroundColor: "#555",
    padding: 12,
    borderRadius: 8,
    width: "48%",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});