import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = ({ title, onPress, type = 'PRIMARY', style, textStyle }) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        type === 'PRIMARY' ? styles.container_PRIMARY : styles.container_SECONDARY,
        style
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.text,
          type === 'PRIMARY' ? styles.text_PRIMARY : styles.text_SECONDARY,
          textStyle
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 16,
    marginVertical: 10,
    alignItems: 'center',
    borderRadius: 8, // Less rounded, more professional
  },
  container_PRIMARY: {
    backgroundColor: '#000000', // Pitch Black
  },
  container_SECONDARY: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  text: {
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.5,
    textTransform: 'uppercase', // Very premium feel
  },
  text_PRIMARY: {
    color: '#ffffff',
  },
  text_SECONDARY: {
    color: '#000000',
  },
});

export default CustomButton;
