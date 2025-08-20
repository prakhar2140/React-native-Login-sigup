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

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>

const Login = ({ navigation }: LoginScreenProps) => {
  const { appwrite, setIsLoggedIn } = useContext(AppwriteContext)

  const [error, setError] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const buttonMarginTop = error.length > 0 ? 10 : 20;

  const handleLogin = () => {
    if (email.length < 1 || password.length < 1) {
      setError('All fields are required');
    } else {
      const user = { email, password };
      appwrite
        .login(user)
        .then((response: any) => {
          if (response) {
            setIsLoggedIn(true)
            Snackbar.show({
              text: 'Login Success',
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

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          style={[styles.btn, { marginTop: buttonMarginTop }]}
        >
          <Text style={styles.btnText}>Login</Text>
        </Pressable>

        {/* Signup navigation */}
        <Pressable
          onPress={() => navigation.navigate('Signup')}
          style={styles.loginContainer}>
          <Text style={styles.haveAccountLabel}>
            Don’t have an account?{' '}
            <Text style={styles.loginLabel}>Signup</Text>
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA'
  },
  formContainer: {
    width: '85%',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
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

export default Login;
