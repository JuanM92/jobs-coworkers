import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Service } from '../types/service';
import Colors from '../constants/colors';
import { 
  Hammer, 
  Paintbrush, 
  Wrench, 
  Droplet, 
  Zap, 
  Trees, 
  Sparkles,
  MapPin,
  Clock,
  DollarSign,
  SunDim 
} from 'lucide-react-native';

const categoryIcons = {
  carpinteria: Hammer,
  pintura: Paintbrush,
  mecanica: Wrench,
  plomeria: Droplet,
  electricidad: Zap,
  jardineria: Trees,
  limpieza: Sparkles,
  polarizado: SunDim,
};

const categoryColors = {
  carpinteria: '#8B4513',
  pintura: '#EC4899',
  mecanica: '#6366F1',
  plomeria: '#06B6D4',
  electricidad: '#F59E0B',
  jardineria: '#10B981',
  limpieza: '#A855F7',
  polarizado: '#158506ff'
};

const urgencyColors = {
  baja: Colors.gray,
  media: Colors.warning,
  alta: Colors.error,
};

const statusLabels = {
  disponible: 'Disponible',
  en_progreso: 'Proceso',
  completado: 'Completado',
};

interface ServiceCardProps {
  service: Service;
  onPress: () => void;
}

export default function ServiceCard({ service, onPress }: ServiceCardProps) {
  const Icon = categoryIcons[service.category];
  const categoryColor = categoryColors[service.category];
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={styles.touchable}
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={[styles.iconContainer, { backgroundColor: categoryColor }]}>
              <Icon color={Colors.white} size={20} />
            </View>
            <View style={styles.headerRight}>
              <View style={styles.statusBadge}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        service.status === 'disponible'
                          ? Colors.success
                          : service.status === 'en_progreso'
                          ? Colors.primary
                          : Colors.gray,
                    },
                  ]}
                />
                <Text style={styles.statusText}>{statusLabels[service.status]}</Text>
              </View>
              {service.status === 'disponible' && (
                <View style={[styles.urgencyBadge, { borderColor: urgencyColors[service.urgency] }]}>
                  <Text style={[styles.urgencyText, { color: urgencyColors[service.urgency] }]}>
                    {service.urgency.charAt(0).toUpperCase() + service.urgency.slice(1)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text style={styles.title} numberOfLines={1}>
            {service.title}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {service.description}
          </Text>

          <View style={styles.infoRow}>
            <MapPin color={Colors.gray} size={14} />
            <Text style={styles.infoText} numberOfLines={1}>
              {service.address}
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={styles.footerLeft}>
              <Clock color={Colors.gray} size={14} />
              <Text style={styles.footerText}>{service.estimatedDuration}</Text>
            </View>
            <View style={styles.priceContainer}>
              <DollarSign color={Colors.primary} size={16} />
              <Text style={styles.price}>{service.price}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  touchable: {
    borderRadius: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.veryLightGray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.veryLightGray,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    color: Colors.darkGray,
    fontWeight: '600' as const,
  },
  urgencyBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  urgencyText: {
    fontSize: 11,
    fontWeight: '600' as const,
  },
  title: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.black,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: Colors.gray,
    lineHeight: 20,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: Colors.gray,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.veryLightGray,
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerText: {
    fontSize: 13,
    color: Colors.gray,
    fontWeight: '500' as const,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary + '15',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
});