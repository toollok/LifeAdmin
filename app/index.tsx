import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/providers/AuthProvider';
import { isBackendConfigured } from '@/lib/supabase';

export default function Index() {
  const { session, loading } = useAuth();
  if (loading) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator/></View>;
  if (!isBackendConfigured) return <Redirect href="/setup"/>;
  return <Redirect href={session ? '/(tabs)/home' : '/login'}/>;
}
