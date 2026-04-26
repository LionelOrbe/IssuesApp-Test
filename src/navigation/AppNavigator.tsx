// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { IssuesListScreen } from '../screens/IssuesListScreen';
import { IssueDetailScreen } from '../screens/IssueDetailScreen';
import { Colors, Typography } from '../theme';
import { RootStackParamList } from '../types';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        cardStyle: { backgroundColor: Colors.bgScreen },
        headerStyle: {
          backgroundColor: Colors.bgCard,
          elevation: 0,
          shadowColor: Colors.borderDefault,
          shadowOpacity: 0.15,
          shadowRadius: 2,
          shadowOffset: { width: 0, height: 1 },
          borderBottomWidth: 1,
          borderBottomColor: Colors.borderDefault,
        },
        headerTitleStyle: {
          color: Colors.textPrimary,
          fontSize: Typography.fontSize.md,
          fontWeight: Typography.fontWeight.semibold,
        },
        headerTintColor: Colors.primary,
      }}
    >
      <Stack.Screen
        name="IssuesList"
        component={IssuesListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="IssueDetail"
        component={IssueDetailScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
