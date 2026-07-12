import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CustomInput = ({ value, setValue, placeholder, secureTextEntry, errorMessage, iconName }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View 
        style={[
          styles.inputContainer, 
          isFocused && styles.inputFocused,
          errorMessage ? styles.inputError : null
        ]}
      >
        {iconName && (
          <Ionicons 
            name={iconName} 
            size={20} 
            color={isFocused ? "#000000" : "#9ca3af"} 
            style={styles.icon} 
          />
        )}
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          style={styles.input}
          secureTextEntry={secureTextEntry}
          placeholderTextColor="#9ca3af"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  inputFocused: {
    borderColor: '#000000',
    borderWidth: 1.5,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000000',
  },
  inputError: {
    borderColor: '#e11d48', // Crimson Red
  },
  errorText: {
    color: '#e11d48',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
});

export default CustomInput;
