import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { Colors } from '../../assets/images/Colors'

const TabLayout = () => {
  return ( 
  <>
    <Tabs 
        screenOptions={{
            headerShown:false, 
            tabBarActiveTintColor: Colors.PRIMARY, 
            tabBarActiveTintColor: Colors.dark.text,
            tabBarStyle: {
                backgroundColor: Colors.SECONDARY, 
                paddingBottom:14,
                height:80,
            },
            tabBarLabelStyle:{
                fontSize:14,
                fontWeight:'bold',
            }
        }}>
        <Tabs.Screen 
            name='home' 
            options={{
                title:"Home", 
                tabBarIcon: ({ color }) => 
                <Ionicons size={24} 
                name="home" color={color} />
            }} 
                />
        <Tabs.Screen 
            name='history' 
            options={{
                title:"Histery",
                tabBarIcon: ({ color }) => 
                <Ionicons size={24} 
                name="time" color={color} />
        }} />
        <Tabs.Screen 
            name='profile' 
            options={{
                title:"Profile",
                tabBarIcon: ({ color }) => 
                <Ionicons size={24} 
                name="person-sharp" color={color} />
        }} />
    </Tabs>
  </>
  )
}

export default TabLayout