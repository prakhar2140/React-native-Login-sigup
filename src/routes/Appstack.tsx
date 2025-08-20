import React from "react";
import Home from "../screens/Home";
import { createNativeStackNavigator} from "@react-navigation/native-stack";


export type AppStackParamList = {
    Home: undefined;
}


const Stack = createNativeStackNavigator<AppStackParamList>();


const Appstack = () => {
    return(
        <Stack.Navigator
        screenOptions = {{
            headerTitleAlign:'center',
            headerBackTitle: '',   // ✅ hides the back title

        }}
        >
            <Stack.Screen name= 'Home' component = {Home} />
        </Stack.Navigator>
    )
}
export default Appstack;