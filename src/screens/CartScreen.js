import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';
import CustomButton from '../components/CustomButton';

const CartScreen = ({ navigation }) => {
  const { cartItems, removeFromCart, getTotalPrice } = useContext(CartContext);
  
  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.thumbnail }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.itemPrice}>
          Rp {(item.price * 15000).toLocaleString('id-ID')}
        </Text>
        <View style={styles.quantityContainer}>
          <Text style={styles.itemQuantity}>QTY: {item.quantity}</Text>
        </View>
      </View>
      <TouchableOpacity
         style={styles.deleteBtn}
         onPress={() => removeFromCart(item.id)}
      >
        <Ionicons name="close-outline" size={24} color="#000000" />
      </TouchableOpacity>
    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>SHOPPING BAG</Text>
      </View>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="bag-outline" size={60} color="#000000" />
          <Text style={styles.emptyText}>Your bag is empty.</Text>
          <CustomButton
             title="START SHOPPING"
             onPress={() => navigation.navigate('HomeTab')}
             style={{ width: 220, marginTop: 30 }}
          />
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
          <View style={styles.bottomBar}>
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>SUBTOTAL</Text>
              <Text style={styles.totalAmount}>
                Rp {(getTotalPrice() * 15000).toLocaleString('id-ID')}
              </Text>
            </View>
            <CustomButton
               title="PROCEED TO CHECKOUT"
               onPress={() => alert('Checkout not available')}
               style={styles.checkoutBtn}
            />
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Pure white
  },
  header: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#000000',
    letterSpacing: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 20,
    fontWeight: '500',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    alignItems: 'flex-start',
  },
  itemImage: {
    width: 80,
    height: 100,
    backgroundColor: '#f9fafb',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 12,
  },
  quantityContainer: {
    alignSelf: 'flex-start',
  },
  itemQuantity: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  deleteBtn: {
    padding: 8,
  },
  bottomBar: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '700',
    letterSpacing: 1,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000000',
  },
  checkoutBtn: {
    marginVertical: 0,
    borderRadius: 0,
  },
});

export default CartScreen;
