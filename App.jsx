import { View, Text, ScrollView, Button } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductWrapper from './components/productwraper'
import Userslist from './components/Userslist'

const stack  =createNativeStackNavigator()

function App() {



  return (
    

      <NavigationContainer>
        <stack.Navigator>
          <stack.Screen name='home' component={ProductWrapper} />
          <stack.Screen name='users' component={Userslist} />
        </stack.Navigator>
      </NavigationContainer>

    
  );
}



export default App;
