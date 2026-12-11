import React from 'react';
import { Text, View } from 'react-native';
import { Screen, Heading, Card, colors } from '@/components/ui';
const modules=['Bills & Payments','Subscriptions','Documents','Home Maintenance','Household Inventory','Shopping Lists','Habits & Goals','Important Dates','Travel Planner','Vehicle Manager','Meal Planner','Notes'];
export default function ExploreScreen(){return <Screen><Heading subtitle="Your personal organization space">Explore</Heading>{modules.map((m,i)=><Card key={m} style={{padding:15}}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{m}</Text><Text style={{fontSize:11,color:colors.muted}}>Planned phase {i<3?3:4}</Text></View></Card>)}</Screen>}
