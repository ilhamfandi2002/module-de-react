
import { View,StyleSheet ,ActivityIndicator } from 'react-native'; 
import { ThemeProvider, ThemeContext } from "./context/ThemeContext"; 
import { useEffect, useState, useContext } from "react"; 
import TodoListOfflineScreen from "./screens/TodoListOfflineScreen"; 
import { initDB } from "./services/database"; 


function MainApp() { 
 const { theme } = useContext(ThemeContext); 
 
 return ( 
   <View 
     style={[ 
       styles.container, 
       theme === "dark" ? styles.dark : styles.light, 
     ]} 
   > 
     <TodoListOfflineScreen /> 
   </View> 
 ); 
} 
 
export default function App() { 
 const [dbReady, setDbReady] = useState(false); 
 
 useEffect(() => { 
   const prepareDb = async () => { 
     await initDB();   // attendre SQLite 
     setDbReady(true); // OK pour afficher l’app 
   }; 
 
   prepareDb(); 
 }, []); 
 
 if (!dbReady) { 
   return <ActivityIndicator size="large" />; 
 } 
 
 return ( 
   <ThemeProvider> 
     <MainApp /> 
   </ThemeProvider> 
 ); 
} 
 
 
const styles = StyleSheet.create({ 
 container: { 
   flex: 1, 
   paddingTop: 40, 
 }, 
 light: { 
   backgroundColor: "#ffffff", 
 }, 
dark: { 
backgroundColor: "#121212", 
}, 
}); 