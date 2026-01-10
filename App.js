import React from 'react'; 
import { View, Text, Button } from 'react-native'; 
import { NavigationContainer } from '@react-navigation/native'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import AppBar from './screens/AppBar';
'@react-navigation/bottom-tabs'; 
import { Ionicons } from '@expo/vector-icons'; 
import { SafeAreaProvider, SafeAreaView } from 
'react-native-safe-area-context';
import AuthProvider, { AuthContext } from "./context/AuthContext"; 
import AppDrawer from "./navigation/AppDrawer"; 
import LoginScreen from "./screens/LoginScreen"; 
import { useContext } from "react"; 
import { Provider } from "react-redux"; 
import { store } from "./store/store"; 
import { View, StyleSheet ,ActivityIndicator } from "react-native"; 
import { ThemeProvider, ThemeContext } from "./context/ThemeContext"; 
import TodoListFetchScreen from "./screens/TodoListFetchScreen"; 
import TodoListOfflineScreen from "./screens/TodoListOfflineScreen"; 

const Stack = createNativeStackNavigator(); 
const Tab = createBottomTabNavigator(); 
 
// --- Écrans --- 
function HomeScreen({ navigation }) { 
  return ( 
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}> 
      <Text>
🏠
 Écran d'accueil</Text> 
      <Button 
        title="Aller aux détails" 
        onPress={() => navigation.navigate('Details', { id: 42 })} 
      /> 
    </View> 
  ); 
} 
 
function DetailsScreen({ route }) { 
  return ( 
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}> 
      <Text>
📄
 Écran de détails</Text> 
      {route.params && <Text>ID reçu : {route.params.id}</Text>} 
    </View> 
  ); 
} 
 
function SettingsScreen() { 
  return ( 
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}> 
      <Text>⚙  Paramètres</Text> 
    </View> 
  ); 
} 
 
// --- Navigation par pile --- 
function HomeStack() { 
  return ( 
    <Stack.Navigator  screenOptions={{ headerShown: false }}> 
      <Stack.Screen name="Accueil" component={HomeScreen}  options={{ 
    headerStyle: { backgroundColor: '#007AFF' },    headerTintColor: '#fff',    headerTitleStyle: { 
fontWeight: 'bold' }, 
  }} 
/>
      <Stack.Screen name="Details" component={DetailsScreen}  options={{ title: 'Mes Détails Personnalisés' }} 

/> 
    </Stack.Navigator> 
  ); 
} 
 
// --- Navigation par onglets --- 
export default function App() { 
  return ( 
    <SafeAreaProvider> 
         <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
    <NavigationContainer> 
        <SafeAreaView style={{ backgroundColor: '#007AFF' }}> 
          <AppBar />  
        </SafeAreaView> 
      
        
      
          
      <Tab.Navigator screenOptions={{ headerShown: false ,          
// cacher le header 
tabBarActiveTintColor: 'blue', // couleur de l’onglet 

tabBarInactiveTintColor: 'gray', // couleur de l’onglet 

tabBarStyle: { backgroundColor: '#f0f0f0' }, // style de 
 
tabBarLabelStyle: { fontSize: 14 }, // style du texte 
}} 
> 
{/* tes Tab.Screen ici */}  
        <Tab.Screen name="Maison" component={HomeStack}  options={{ tabBarIcon: ({ color, size 
}) => (  <Ionicons name="home" size={size} color={color} />     ), 
}} /> 
        <Tab.Screen name="Paramètres" component={SettingsScreen}  options={{ tabBarIcon: ({ 
color,    size }) => ( <Ionicons name="settings" size={size} color={color} />  ), 
}}  /> 
      </Tab.Navigator> 
    </NavigationContainer> 
        </SafeAreaView> 
     </SafeAreaProvider>
  ); 
} 
function RootNavigator() { 
 const { user } = useContext(AuthContext); 
 
 return user ? <AppDrawer /> : <LoginScreen />; 
} 
 
export default function App() { 
 return ( 
  <Provider store={store}>
   <AuthProvider> 
     <NavigationContainer> 
       <RootNavigator /> 
     </NavigationContainer> 
   </AuthProvider> 
    </Provider> 
 ); 
}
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
 return ( 
   <ThemeProvider> 
     <MainApp /> 
   </ThemeProvider> 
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