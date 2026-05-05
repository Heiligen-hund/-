import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { PaperProvider, DefaultTheme } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { UserProvider } from './src/context/UserContext';
import { Platform } from 'react-native';

// 导入屏幕组件
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import BlindHomeScreen from './src/screens/blind/BlindHomeScreen';
import VolunteerHomeScreen from './src/screens/volunteer/VolunteerHomeScreen';
import PublishScreen from './src/screens/blind/PublishScreen';
// 平台特定导入
const DiscoverScreen = Platform.OS === 'web' 
  ? require('./src/screens/volunteer/DiscoverScreen.web').default 
  : require('./src/screens/volunteer/DiscoverScreen').default;
import MatchDetailScreen from './src/screens/MatchDetailScreen';
import ChatScreen from './src/screens/ChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';

// 创建导航器
const Stack = createStackNavigator();
const BlindTab = createBottomTabNavigator();
const VolunteerTab = createBottomTabNavigator();

// 深色主题（默认用于视障用户）
const darkTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#ffd700',
    accent: '#ffd700',
    background: '#000000',
    surface: '#121212',
    text: '#ffffff',
    error: '#ff5252',
  },
};

// 视障用户底部导航
function BlindTabNavigator() {
  return (
    <BlindTab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#121212',
          borderTopColor: '#333',
        },
        tabBarActiveTintColor: '#ffd700',
        tabBarInactiveTintColor: '#999',
        headerStyle: {
          backgroundColor: '#121212',
        },
        headerTintColor: '#ffffff',
      }}
    >
      <BlindTab.Screen name="BlindHome" component={BlindHomeScreen} options={{ title: '首页' }} />
      <BlindTab.Screen name="Publish" component={PublishScreen} options={{ title: '发布需求' }} />
      <BlindTab.Screen name="Profile" component={ProfileScreen} options={{ title: '个人中心' }} />
    </BlindTab.Navigator>
  );
}

// 志愿者底部导航
function VolunteerTabNavigator() {
  return (
    <VolunteerTab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTintColor: '#000000',
      }}
    >
      <VolunteerTab.Screen name="VolunteerHome" component={VolunteerHomeScreen} options={{ title: '首页' }} />
      <VolunteerTab.Screen name="Discover" component={DiscoverScreen} options={{ title: '发现需求' }} />
      <VolunteerTab.Screen name="Profile" component={ProfileScreen} options={{ title: '个人中心' }} />
    </VolunteerTab.Navigator>
  );
}

// 根导航器
function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
      <Stack.Screen name="BlindMain" component={BlindTabNavigator} />
      <Stack.Screen name="VolunteerMain" component={VolunteerTabNavigator} />
      <Stack.Screen name="MatchDetail" component={MatchDetailScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Emergency" component={EmergencyScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <UserProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <PaperProvider theme={darkTheme}>
          <NavigationContainer>
            <StatusBar style="light" />
            <RootNavigator />
          </NavigationContainer>
        </PaperProvider>
      </GestureHandlerRootView>
    </UserProvider>
  );
}
