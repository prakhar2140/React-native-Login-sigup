import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform, 
  Pressable 
} from "react-native";
import React, { useState, useContext } from "react";
// Snackbar
import Snackbar from 'react-native-snackbar'
// context API
import { AppwriteContext } from '../appwrite/AppwriteContext'
// Navigation 
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../routes/Authstack";

type SignupScreenProps = NativeStackScreenProps<AuthStackParamList, 'Signup'>

const Signup = ({ navigation }: SignupScreenProps) => {   // ✅ added navigation from props
  const { appwrite, setIsLoggedIn } = useContext(AppwriteContext)

  const [error, setError] = useState<string>('')
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [repeatPassword, setRepeatPassword] = useState<string>('')  // ✅ corrected state name
  const buttonMarginTop = error.length > 0 ? 10 : 20;

  const handleSignUp = () => {   // ✅ fixed case-sensitive bug
    if (
      name.length < 1 ||
      email.length < 1 ||
      password.length < 1 ||
      repeatPassword.length < 1
    ) {
      setError('All fields are required');
    } else if (password !== repeatPassword) {
      setError('Passwords do not match');
    } else {
      const user = { email, password, name };
      appwrite
        .createAccount(user)
        .then((response: any) => {
          if (response) {
            setIsLoggedIn(true)
            Snackbar.show({
              text: 'Signup Success',
              duration: Snackbar.LENGTH_SHORT
            })
          }
        })
        .catch(e => {
          console.log(e)
          setError(e.message)
        })
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      
      <View style={styles.formContainer}>
        <Text style={styles.appName}>Appwrite Auth</Text>

        {/* Name Input */}
        <TextInput
          value={name}
          onChangeText={text => { setError(''); setName(text); }}
          placeholderTextColor={'#AEAEAE'}
          placeholder="Name"
          style={styles.input}
        />

        {/* Email Input */}
        <TextInput
          value={email}
          onChangeText={text => { setError(''); setEmail(text); }}
          placeholderTextColor={'#AEAEAE'}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        {/* Password Input */}
        <TextInput
          value={password}
          onChangeText={text => { setError(''); setPassword(text); }}
          placeholderTextColor={'#AEAEAE'}
          placeholder="Password"
          secureTextEntry
          style={styles.input}
        />

        {/* Confirm Password Input */}
        <TextInput
          value={repeatPassword}   // ✅ fixed mismatch
          onChangeText={text => { setError(''); setRepeatPassword(text); }}
          placeholderTextColor={'#AEAEAE'}
          placeholder="Confirm Password"
          secureTextEntry
          style={styles.input}
        />

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Signup Button */}
        <Pressable
            onPress={handleSignUp}
            style={[styles.btn, { marginTop: buttonMarginTop }]}  // ✅ no TS error now
            >
            <Text style={styles.btnText}>Sign Up</Text>
        </Pressable>


        {/* Login navigation */}
        <Pressable
          onPress={() => navigation.navigate('Login')}
          style={styles.loginContainer}>
          <Text style={styles.haveAccountLabel}>
            Already have an account?{' '}
            <Text style={styles.loginLabel}>Login</Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // ✅ so screen takes full height
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA'
  },
  formContainer: {
    width: '85%',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 5, // ✅ Android shadow
    shadowColor: '#000', // ✅ iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 15,
    color: '#000'
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 10,
    textAlign: 'center'
  },
  btn: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center'
  },
  btnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  },
  loginContainer: {
    marginTop: 20,
    alignItems: 'center'
  },
  haveAccountLabel: {
    fontSize: 14,
    color: '#555'
  },
  loginLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#007AFF'
  }
});

export default Signup;
