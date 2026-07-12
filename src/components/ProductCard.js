import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ProductCard = ({ product, onPress }) => {
  const isBestSeller = product.rating >= 4.5;
  const hasDiscount = product.discountPercentage > 10;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
        
        <TouchableOpacity style={styles.wishlistBtn} activeOpacity={0.7}>
          <Ionicons name="heart-outline" size={18} color="#000000" />
        </TouchableOpacity>

        <View style={styles.badgeContainer}>
          {isBestSeller && (
            <View style={[styles.badge, styles.bestSellerBadge]}>
              <Text style={styles.badgeText}>BEST SELLER</Text>
            </View>
          )}
          {hasDiscount && (
            <View style={[styles.badge, styles.discountBadge]}>
              <Text style={[styles.badgeText, {color: '#ffffff'}]}>-{Math.round(product.discountPercentage)}%</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>
            Rp {(product.price * 15000).toLocaleString('id-ID')}
          </Text>
        </View>
        
        <View style={styles.bottomRow}>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={12} color="#000000" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
          <Text style={styles.category} numberOfLines={1}>{product.category}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    margin: 8,
    borderWidth: 1,
    borderColor: '#f3f4f6', // Very subtle border instead of shadow
    maxWidth: (width / 2) - 24,
  },
  imageContainer: {
    width: '100%',
    height: 160,
    backgroundColor: '#f9fafb',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ffffff',
    padding: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    zIndex: 10,
  },
  badgeContainer: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 4,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  bestSellerBadge: {
    backgroundColor: '#f3f4f6', // Light gray
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  discountBadge: {
    backgroundColor: '#e11d48', // Crimson Red
  },
  badgeText: {
    color: '#000000',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  infoContainer: {
    padding: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    color: '#111827',
    lineHeight: 18,
    marginBottom: 8,
    height: 36,
  },
  priceRow: {
    marginBottom: 8,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000000', // Solid black
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    marginLeft: 4,
  },
  category: {
    fontSize: 11,
    color: '#9ca3af',
    textTransform: 'uppercase',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
    marginLeft: 4,
    letterSpacing: 0.5,
  },
});

export default ProductCard;
