import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { WebView } from 'react-native-webview';

function HybridProductScreen({ route }: any) {
  const { productId } = route.params;
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    fetchProduct(productId);
  }, [productId]);

  const fetchProduct = async (id: string) => {
    // const response = await fetch(`https://api.yourapp.com/products/${id}`);
    // const data = await response.json();
    // setProduct(data);
    // Mock: replace with real API
    await new Promise(res => setTimeout(() => res(undefined), 500));
    setProduct({
      id,
      name: 'Demo Product',
      price: 29.99,
      imageUrl: 'https://picsum.photos/600/400',
      richDescriptionHtml:
        '<h2>Dynamic description</h2><p>This comes from HTML.</p>',
    });
  };

  if (!product) {
    return <Text>Loading...</Text>;
  }

  return (
    <ScrollView style={styles.container}>
      {/* Native components for performance-critical UI */}
      <Image
        source={{ uri: product.imageUrl }}
        style={styles.productImage}
        resizeMode="cover"
      />

      <View style={styles.productHeader}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productPrice}>${product.price}</Text>
      </View>

      {/* Web content for rich, frequently updated descriptions */}
      <WebView
        source={{ html: product.richDescriptionHtml }}
        style={styles.descriptionWebView}
        scrollEnabled={false}
        injectedJavaScript={`
          // Auto-resize WebView to content height
          window.ReactNativeWebView.postMessage(
            JSON.stringify({
              type: 'content_height',
              height: document.body.scrollHeight
            })
          );
          true;
        `}
        onMessage={event => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'content_height') {
              // You can dynamically adjust height if needed
              console.log('Content height:', data.height);
            }
          } catch {}
        }}
      />

      {/* Native action buttons */}
      <TouchableOpacity style={styles.addToCartButton}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buyNowButton}>
        <Text style={styles.buttonText}>Buy Now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  productImage: {
    width: '100%',
    height: 300,
  },
  productHeader: {
    padding: 16,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 20,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  descriptionWebView: {
    height: 300,
    marginHorizontal: 16,
  },
  addToCartButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyNowButton: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HybridProductScreen;
