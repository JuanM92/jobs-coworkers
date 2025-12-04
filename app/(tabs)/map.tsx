import React, { useRef, useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, ScrollView, Dimensions } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import ServiceBottomSheet from '../../components/ServiceBottomSheet';
import { useServices } from '../../context/ServicesContext';
import { ServiceCategory } from '../../types/service';
import Colors from '../../constants/colors';
import { MapPin } from 'lucide-react-native';
import SERVER from '@/config/config';

let MapView: any;
let Marker: any;
let PROVIDER_GOOGLE: any;

if (Platform.OS !== 'web') {
  const MapModule = require('react-native-maps');
  MapView = MapModule.default;
  Marker = MapModule.Marker;
  PROVIDER_GOOGLE = MapModule.PROVIDER_GOOGLE;
}
const categoryColors: Record<ServiceCategory, string> = {
  carpinteria: '#8B4513',
  pintura: '#EC4899',
  mecanica: '#6366F1',
  plomeria: '#06B6D4',
  electricidad: '#F59E0B',
  jardineria: '#10B981',
  limpieza: '#A855F7',
  polarizado: '#158506ff'
};

const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): string => {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)}km`;
};

const MapScreen = () => {
  const router = useRouter();
  const mapRef = useRef<any>(null);
  const { services, setSelectedService, setServices } = useServices();
  const [selectedMarker, setSelectedMarker] = useState<string | null>(null);
  
  const userLocation = useMemo(() => ({ latitude: -12.0464, longitude: -77.0428 }), []);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const resp = await fetch(`${SERVER}api/getAllServices`);
        const data = await resp.json();
        const normalized = data.map((s: { category: any; latitude: any; longitude: any; }) => ({
          ...s,
          category: s.category,
          location: {
            latitude: Number(s.latitude),
            longitude: Number(s.longitude),
          },
        }));
        setServices (normalized);
        console.log("🔄 Marcadores actualizados");
      } catch (err) {
        console.log("❌ Error actualizando marcadores", err);
      }
    };
    loadServices();
    const interval = setInterval(loadServices, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkerPress = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      setSelectedMarker(serviceId);
      if (Platform.OS !== 'web') {
        mapRef.current?.animateToRegion({
          latitude: service.location.latitude,
          longitude: service.location.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      }
    }
  };

  const handleViewDetails = () => {
    const service = services.find(s => s.id === selectedMarker);
    if (service) {
      setSelectedService(service);
      router.push('/details');
    }
  };

  const initialRegion = {
    latitude: services[0]?.location.latitude || -12.0464,
    longitude: services[0]?.location.longitude || -77.0428,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  };

  const selectedService = services.find(s => s.id === selectedMarker);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Mapa de Servicios',
          headerStyle: {
            backgroundColor: Colors.surface,
          },
          headerTintColor: Colors.black,
          headerTitleStyle: {
            fontWeight: '700' as const,
            fontSize: 20,
          },
          headerShadowVisible: false,
        }}
      />

      {Platform.OS !== 'web' ? (
        <>
          <MapView
            ref={mapRef}
            pointerEvents={selectedService ? "none" : "auto"}
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            style={styles.map}
            initialRegion={initialRegion}
            showsUserLocation
            showsMyLocationButton
          >
            {services.map(service => (
              <Marker
                key={service.id}
                coordinate={{latitude: service.location.latitude, longitude: service.location.longitude}}
                onPress={() => handleMarkerPress(service.id)}
                pinColor={categoryColors[service.category]}
              />
            ))}
          </MapView>

          <View style={styles.legend}>
            <Text style={styles.legendTitle}>Servicios disponibles: {services.length}</Text>
          </View>
        </>
      ) : (
        <ScrollView style={styles.webContainer}>
          <View style={styles.webHeader}>
            <MapPin size={24} color={Colors.primary} />
            <Text style={styles.webTitle}>Servicios Disponibles</Text>
            <Text style={styles.webSubtitle}>{services.length} servicios cerca de ti</Text>
          </View>
          <View style={styles.servicesGrid}>
            {services.map(service => (
              <TouchableOpacity
                key={service.id}
                style={styles.webServiceCard}
                onPress={() => {
                  setSelectedService(service);
                  router.push('/details');
                }}
              >
                <View
                  style={[
                    styles.webCategoryBadge,
                    { backgroundColor: categoryColors[service.category] },
                  ]}
                >
                  <Text style={styles.categoryText}>
                    {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
                  </Text>
                </View>
                <Text style={styles.webServiceTitle}>{service.title}</Text>
                <Text style={styles.webServiceAddress} numberOfLines={1}>
                  {service.address}
                </Text>
                <View style={styles.webServiceFooter}>
                  <Text style={styles.webServicePrice}>${service.price}</Text>
                  <Text style={styles.webServiceDistance}>
                    {calculateDistance(
                      userLocation.latitude,
                      userLocation.longitude,
                      service.location.latitude,
                      service.location.longitude
                    )}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}

      {selectedService && (
        <ServiceBottomSheet
          selectedService={selectedService}
          onClose={() => setSelectedMarker(null)}
          onViewDetails={handleViewDetails}
          categoryColors={categoryColors}
        />
      )}
    </View>
  );
}

export default MapScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  webContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  webHeader: {
    padding: 24,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  webTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.black,
    marginTop: 12,
  },
  webSubtitle: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 4,
  },
  servicesGrid: {
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  webServiceCard: {
    width: Platform.OS === 'web' ? (Dimensions.get('window').width / 2 - 24) : '48%',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  webCategoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  webServiceTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 4,
  },
  webServiceAddress: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 12,
  },
  webServiceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  webServicePrice: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  webServiceDistance: {
    fontSize: 12,
    color: Colors.gray,
  },
  legend: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: Colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  legendTitle: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.black,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.lightGray,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  sheetContent: {
    padding: 20,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.white,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 8,
  },
  sheetAddress: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 16,
  },
  sheetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceTag: {
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  priceText: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  detailsButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  detailsButtonText: {
    fontSize: 15,
    fontWeight: '600' as const,
    color: Colors.white,
  },
});
