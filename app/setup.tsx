import React from 'react';
import { Text, View, Linking } from 'react-native';
import { Screen, Heading, Card, Button, colors } from '@/components/ui';
export default function SetupScreen() {
 return <Screen><View style={{ flex: 1, justifyContent: 'center' }}><Heading subtitle="One setup step before accounts and cloud sync can work.">Connect your backend</Heading><Card><Text style={{ color: colors.ink, fontSize: 16, lineHeight: 24 }}>Create a free Supabase project, copy its Project URL and anon key into your local .env file, then restart Expo. The app intentionally does not fake sign-in or save cloud data before this is configured.</Text></Card><Button title="Open Supabase" onPress={() => Linking.openURL('https://supabase.com/dashboard')}/></View></Screen>;
}
