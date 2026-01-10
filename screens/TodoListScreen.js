import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { addTodo } from "../store/todosSlice";
import AppBar from "../components/AppBar";
import { useTodoStore } from "../store/useTodoStore"; 
const { todos, addTodo } = useTodoStore(); 

export default function TodoListScreen({ navigation }) {
  const todos = useSelector(state => state.todos); // state global
  const dispatch = useDispatch();
  

  // On initialise les tâches une seule fois
  useEffect(() => {
    if (todos.length === 0) { // évite d'ajouter plusieurs fois
      dispatch(addTodo({ id: 1, title: "Faire les courses" }));
      dispatch(addTodo({ id: 2, title: "Sortir le chien" }));
      dispatch(addTodo({ id: 3, title: "Coder une app RN" }));
    }
  }, []);

  // Gestion du clic sur une tâche
  const handlePress = (item) => {
    navigation.navigate("Détails", item);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <AppBar title="Mes tâches" />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item)}>
            <Text style={{ padding: 10, fontSize: 18 }}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
