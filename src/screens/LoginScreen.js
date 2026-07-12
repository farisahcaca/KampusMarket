import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { AuthContext } from '../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [errors, setErrors] = useState({});
  const { login } = useContext(AuthContext);

  const validateEmail = (email) => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleLogin = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Nama lengkap wajib diisi';
    if (!email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!password) {
      newErrors.password = 'Password wajib diisi';
    } else if (password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      login(name, email);
      navigation.replace('MainTabs');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.keyboardAvoidingView}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons name="cart" size={40} color="#000000" />
            </View>
            <Text style={styles.title}>KAMPUSMARKET</Text>
            <Text style={styles.subtitle}>Curated Secondhand Goods</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sign In</Text>
            
            <CustomInput
              value={name}
              setValue={setName}
              placeholder="Full Name"
              iconName="person-outline"
              errorMessage={errors.name}
            />
            <CustomInput
              value={email}
              setValue={setEmail}
              placeholder="Email Address"
              iconName="mail-outline"
              errorMessage={errors.email}
            />
            <CustomInput
              value={password}
              setValue={setPassword}
              placeholder="Password"
              secureTextEntry
              iconName="lock-closed-outline"
              errorMessage={errors.password}
            />

            <View style={styles.buttonContainer}>
              <CustomButton title="Continue" onPress={handleLogin} />
            </View>
          </View>
          
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff', // Pure white
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  iconContainer: {
    padding: 20,
    borderRadius: 50,
    backgroundColor: '#f5f5f5',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 8,
    letterSpacing: 2, // Wider tracking for premium look
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '400',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#ffffff',
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 24,
  },
  buttonContainer: {
    marginTop: 32,
  },
});

export default LoginScreen;
