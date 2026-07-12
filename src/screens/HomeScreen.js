import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TextInput, TouchableOpacity, StatusBar, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import BannerCarousel from '../components/BannerCarousel';
import { AuthContext } from '../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { userData } = useContext(AuthContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, selectedCategory, products]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://dummyjson.com/products?limit=0');
      
      // Filter produk agar lebih relevan dengan tema "Barang Bekas Mahasiswa"
      const allowedCategories = [
        'smartphones', 'laptops', 'furniture', 'mens-shirts', 'womens-dresses', 
        'mens-shoes', 'womens-shoes', 'mens-watches', 'womens-watches', 
        'womens-bags', 'sunglasses', 'motorcycle'
      ];
      
      const studentProducts = response.data.products.filter(p => allowedCategories.includes(p.category));
      
      setProducts(studentProducts);
      
      const uniqueCategories = ['All', ...new Set(studentProducts.map(p => p.category))];
      setCategories(uniqueCategories);
    } catch (err) {
      setError('Failed to load products. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const renderFlashSaleItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.flashSaleCard} 
      activeOpacity={0.8}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.flashSaleImage} />
      <View style={styles.flashSaleBadge}>
        <Text style={styles.flashSaleBadgeText}>-{Math.round(item.discountPercentage)}%</Text>
      </View>
      <Text style={styles.flashSalePrice}>
        Rp {((item.price * 15000) * (1 - item.discountPercentage/100)).toLocaleString('id-ID', { maximumFractionDigits: 0 })}
      </Text>
      <View style={styles.flashSaleProgressBg}>
        <View style={[styles.flashSaleProgressFill, { width: `${Math.random() * 50 + 40}%` }]} />
      </View>
      <Text style={styles.flashSaleSisaText}>SEGERA HABIS</Text>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.greeting}>Welcome back, {userData?.name?.split(' ')[0] || 'User'}.</Text>
      
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#000000" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search items..."
          placeholderTextColor="#9ca3af"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <BannerCarousel />

      {/* Flash Sale Section */}
      {products.length > 0 && (
        <View style={styles.flashSaleSection}>
          <View style={styles.flashSaleHeader}>
            <View style={styles.flashSaleTitleRow}>
              <Ionicons name="flash" size={24} color="#e11d48" />
              <Text style={styles.flashSaleTitle}>FLASH SALE</Text>
            </View>
            <View style={styles.timerContainer}>
              <Text style={styles.timerText}>02 : 15 : 30</Text>
            </View>
          </View>
          
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={products.filter(p => p.discountPercentage > 12).slice(0, 8)}
            keyExtractor={item => item.id.toString()}
            renderItem={renderFlashSaleItem}
            contentContainerStyle={styles.flashSaleList}
          />
        </View>
      )}

      {/* Kategori */}
      <View style={styles.categoryHeader}>
        <Text style={styles.sectionTitle}>COLLECTIONS</Text>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.categoryBadge, selectedCategory === item && styles.categoryBadgeActive]}
            onPress={() => setSelectedCategory(item)}
            activeOpacity={0.8}
          >
            <Text style={[styles.categoryText, selectedCategory === item && styles.categoryTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.categoryList}
      />
    </View>
  );

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#000000" />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchProducts}>
            <Text style={styles.retryText}>TRY AGAIN</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <FlatList
        key="_"
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('ProductDetail', { product: item })} 
          />
        )}
        ListHeaderComponent={renderHeader()}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>No products found.</Text>
          </View>
        }
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {renderContent()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Pure white
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 100,
  },
  errorText: {
    color: '#000000',
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14,
  },
  retryButton: {
    backgroundColor: '#000000',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
    letterSpacing: 1,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 14,
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 30,
  },
  headerContainer: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#ffffff',
    marginBottom: 8,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb', // Very light gray
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: '#000000',
  },
  
  // Flash Sale Styles
  flashSaleSection: {
    marginBottom: 24,
    marginTop: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 20,
  },
  flashSaleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  flashSaleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flashSaleTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#e11d48',
    letterSpacing: 1,
    marginLeft: 6,
  },
  timerContainer: {
    backgroundColor: '#000000',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  timerText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 1,
  },
  flashSaleList: {
    paddingHorizontal: 12,
  },
  flashSaleCard: {
    width: 140,
    backgroundColor: '#ffffff',
    padding: 0,
    marginHorizontal: 8,
    position: 'relative',
  },
  flashSaleImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#f3f4f6',
    marginBottom: 12,
  },
  flashSaleBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#e11d48',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  flashSaleBadgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
  },
  flashSalePrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 6,
  },
  flashSaleProgressBg: {
    width: '100%',
    height: 6,
    backgroundColor: '#f3f4f6',
    borderRadius: 3,
    marginBottom: 4,
    overflow: 'hidden',
  },
  flashSaleProgressFill: {
    height: '100%',
    backgroundColor: '#e11d48', // Crimson red progress
    borderRadius: 3,
  },
  flashSaleSisaText: {
    fontSize: 10,
    color: '#e11d48',
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Category Styles
  categoryHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#000000',
    letterSpacing: 1,
  },
  categoryList: {
    paddingRight: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  categoryBadge: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f9fafb',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 0, // Square edges for minimal look
  },
  categoryBadgeActive: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  categoryText: {
    color: '#4b5563',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  categoryTextActive: {
    color: '#ffffff',
  },
});

export default HomeScreen;
