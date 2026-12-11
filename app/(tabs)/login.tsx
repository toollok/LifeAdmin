import React, { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Screen, Heading, Field, Button, colors } from '@/components/ui';
import { supabase } from '@/lib/supabase';
export default function LoginScreen() {
 const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [busy,setBusy]=useState(false);
 const login=async()=>{ if(!supabase) return; setBusy(true); const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password}); setBusy(false); if(error) Alert.alert('Unable to sign in',error.message); };
 const register=async()=>{ if(!supabase) return; setBusy(true); const {error}=await supabase.auth.signUp({email:email.trim(),password}); setBusy(false); Alert.alert(error?'Registration failed':'Check your email',error?.message ?? 'If email confirmation is enabled, verify your address before signing in.'); };
 const reset=async()=>{ if(!supabase||!email.trim()) return Alert.alert('Email required','Enter your email address first.'); const {error}=await supabase.auth.resetPasswordForEmail(email.trim()); Alert.alert(error?'Could not send reset email':'Check your inbox',error?.message ?? 'Password reset instructions have been requested.'); };
 return <Screen><View style={{flex:1,justifyContent:'center',gap:14}}><Heading subtitle="Your personal life, thoughtfully organized.">Welcome back</Heading><Field autoCapitalize="none" keyboardType="email-address" placeholder="Email address" value={email} onChangeText={setEmail}/><Field placeholder="Password" secureTextEntry value={password} onChangeText={setPassword}/><Button title={busy?'Please wait…':'Sign in'} onPress={login} disabled={busy||!email||!password}/><Button title="Create free account" onPress={register} secondary disabled={busy||!email||password.length<8}/><Text onPress={reset} style={{textAlign:'center',color:colors.primary,padding:10}}>Forgot password?</Text><Text style={{textAlign:'center',color:colors.muted,fontSize:12}}>Free for everyone. No subscriptions or paid feature tiers.</Text></View></Screen>;
}
