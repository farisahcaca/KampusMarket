import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions, Modal, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';

const { width, height } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);
  
  // States for Bottom Sheet
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [actionType, setActionType] = useState('CART'); // 'CART' or 'BUY'

  const handleOpenModal = (type) => {
    setActionType(type);
    setModalVisible(true);
  };

  const handleConfirm = () => {
    addToCart(product, quantity);
    setModalVisible(false);
    setQuantity(1); // Reset
    navigation.navigate('CartTab'); // Langsung beralih ke halaman keranjang
  };

  const increaseQty = () => {
    if (quantity < product.stock) {
      setQuantity(prev => prev + 1);
    }
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
          
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#000000" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.favoriteButton}>
            <Ionicons name="heart-outline" size={24} color="#000000" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{product.title}</Text>
          </View>

          <Text style={styles.price}>Rp {(product.price * 15000).toLocaleString('id-ID')}</Text>
          
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{product.category}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>RATING {product.rating}</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>STOCK {product.stock}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>DESCRIPTION</Text>
          <Text style={styles.description}>{product.description}</Text>
          
          <Text style={styles.sectionTitle}>RETURN POLICY</Text>
          <Text style={styles.description}>Items can be returned within 7 days of delivery. Must be unused and in original packaging.</Text>
        </View>
      </ScrollView>

      {/* Shopee Style Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.chatButton}>
          <Ionicons name="chatbubbles-outline" size={22} color="#4b5563" />
          <Text style={styles.chatText}>Chat</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.cartButton} 
          onPress={() => handleOpenModal('CART')}
        >
          <Text style={styles.cartButtonText}>Keranjang</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.buyButton} 
          onPress={() => handleOpenModal('BUY')}
        >
          <Text style={styles.buyButtonText}>Beli Sekarang</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.modalDismissArea} />
          </TouchableWithoutFeedback>
          
          <View style={styles.bottomSheet}>
            {/* Header Modal */}
            <View style={styles.sheetHeader}>
              <Image source={{ uri: product.thumbnail }} style={styles.sheetImage} />
              <View style={styles.sheetHeaderInfo}>
                <Text style={styles.sheetPrice}>Rp {(product.price * 15000).toLocaleString('id-ID')}</Text>
                <Text style={styles.sheetStock}>Sisa Stok: {product.stock}</Text>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeModalBtn}>
                <Ionicons name="close-outline" size={28} color="#9ca3af" />
              </TouchableOpacity>
            </View>

            {/* Content Modal */}
            <View style={styles.sheetContent}>
              <View style={styles.quantityRow}>
                <Text style={styles.quantityLabel}>Jumlah</Text>
                <View style={styles.quantitySelector}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
                    <Ionicons name="remove" size={20} color="#000000" />
                  </TouchableOpacity>
                  <View style={styles.qtyValueContainer}>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                  </View>
                  <TouchableOpacity style={styles.qtyBtn} onPress={increaseQty}>
                    <Ionicons name="add" size={20} color="#000000" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Footer Modal */}
            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>
                {actionType === 'CART' ? 'Masukkan Keranjang' : 'Beli Sekarang'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    paddingBottom: 80,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: width * 1.2, // Taller image for fashion/premium look
    backgroundColor: '#f9fafb',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoContainer: {
    padding: 24,
    backgroundColor: '#ffffff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#000000',
    lineHeight: 30,
    letterSpacing: 0.5,
  },
  price: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 24,
  },
  badgeRow: {
    flexDirection: 'row',
    marginBottom: 32,
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6',
    paddingVertical: 16,
  },
  badge: {
    marginRight: 20,
  },
  badgeText: {
    color: '#6b7280',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 12,
    letterSpacing: 1,
  },
  description: {
    fontSize: 15,
    color: '#4b5563',
    lineHeight: 26,
    marginBottom: 32,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  chatButton: {
    width: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
  },
  chatText: {
    fontSize: 10,
    color: '#4b5563',
    marginTop: 4,
  },
  cartButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  cartButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
  },
  buyButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  buyButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalDismissArea: {
    flex: 1,
  },
  bottomSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: height * 0.4,
  },
  sheetHeader: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    paddingBottom: 24,
  },
  sheetImage: {
    width: 100,
    height: 100,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sheetHeaderInfo: {
    flex: 1,
    marginLeft: 16,
    marginBottom: 4,
  },
  sheetPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 8,
  },
  sheetStock: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
  },
  closeModalBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  sheetContent: {
    marginBottom: 32,
  },
  quantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
  },
  qtyBtn: {
    padding: 10,
    paddingHorizontal: 14,
  },
  qtyValueContainer: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000000',
  },
  confirmButton: {
    backgroundColor: '#000000',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});

export default ProductDetailScreen;
