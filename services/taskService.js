import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "./firebase/config";

const tasksCollection = collection(db, "tasks");

export const addTask = async (task) => {
  try {
    await addDoc(tasksCollection, { text: task });
  } catch (error) {
    console.error("Error adding task: ", error);
  }
};

export const getTasks = async () => {
  try {
    const snapshot = await getDocs(tasksCollection);
    return snapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
  } catch (error) {
    console.error("Error getting tasks: ", error);
    return [];
  }
};

export const deleteTask = async (id) => {
  try {
    const taskDoc = doc(db, "tasks", id);
    await deleteDoc(taskDoc);
  } catch (error) {
    console.error("Error deleting task: ", error);
  }
};
