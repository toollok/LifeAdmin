import React from 'react';
import { Tabs } from 'expo-router';
import { colors } from '@/components/ui';
export default function TabLayout(){ return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarStyle:{height:66,paddingBottom:8,paddingTop:8}}}><Tabs.Screen name="home" options={{title:'Home',tabBarLabel:'Home'}}/><Tabs.Screen name="calendar" options={{title:'Calendar',tabBarLabel:'Calendar'}}/><Tabs.Screen name="add" options={{title:'Add',tabBarLabel:'Add'}}/><Tabs.Screen name="explore" options={{title:'Explore',tabBarLabel:'Explore'}}/><Tabs.Screen name="profile" options={{title:'Profile',tabBarLabel:'Profile'}}/></Tabs>; }
