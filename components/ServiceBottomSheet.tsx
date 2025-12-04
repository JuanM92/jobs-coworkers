import { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import Colors from '../constants/colors';

type Service = {
  id: string;
  title: string;
  address: string;
  price: number;
  category: string;
};

type Props = {
  selectedService: Service | null;
  onClose: () => void;
  onViewDetails: () => void;
  categoryColors: Record<string, string>;
};

export default function ServiceBottomSheet({
  selectedService,
  onClose,
  onViewDetails,
  categoryColors,
}: Props) {
  const translateY = useRef(new Animated.Value(0)).current;
  const CLOSE_THRESHOLD = 100;

  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationY: translateY } }],
    { useNativeDriver: true }
  );

  const onHandlerStateChange = (event: any) => {
    const { state, translationY } = event.nativeEvent;

    if (state === State.END) {
      if (translationY > CLOSE_THRESHOLD) {
        // Cerrar con animación
        Animated.timing(translateY, {
          toValue: 500,
          duration: 200,
          useNativeDriver: true,
        }).start(onClose);
      } else {
        // Volver a posición original
        Animated.timing( translateY, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start();
      }
    }
  };

  if (!selectedService) return null;

  return (
    <PanGestureHandler
      onGestureEvent={onGestureEvent}
      onHandlerStateChange={onHandlerStateChange}
      activeOffsetY={10}
    >
      <Animated.View
        style={[
          styles.bottomSheet,
          { transform: [{ translateY }] },
        ]}
      >
      <View style={styles.handle} />
        <View style={styles.sheetContent}>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: categoryColors[selectedService.category] },
            ]}
          >
            <Text style={styles.categoryText}>
              {selectedService.category.charAt(0).toUpperCase() +
                selectedService.category.slice(1)}
            </Text>
          </View>
          <Text style={styles.sheetTitle}>{selectedService.title}</Text>
          <Text style={styles.sheetAddress}>{selectedService.address}</Text>
          <View style={styles.sheetRow}>
            <View style={styles.priceTag}>
              <Text style={styles.priceText}>${selectedService.price}</Text>
            </View>
            <TouchableOpacity style={styles.detailsButton} onPress={onViewDetails}>
              <Text style={styles.detailsButtonText}>Ver Detalles</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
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
    fontWeight: '600',
    color: Colors.white,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '700',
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
    fontWeight: '700',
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
    fontWeight: '600',
    color: Colors.white,
  },
});