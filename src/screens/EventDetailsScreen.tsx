import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Share,
  Dimensions,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { toggleFavorite, Event } from '../store/favoritesSlice';

const { width } = Dimensions.get('window');

interface EventDetailsScreenProps {
  route: {
    params: {
      event: Event;
    };
  };
  navigation: any;
}

export const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({ route, navigation }) => {
  const { event } = route.params;
  const dispatch = useDispatch();
  const favoriteEvents = useSelector((state: RootState) => state.favorites.items);

  const isFavorited = favoriteEvents.some((fav) => fav.event_date_id === event.event_date_id);

  const handleShare = async () => {
    try {
      await Share.share({
        title: event.event_name,
        message: `Check out this event: ${event.event_name} in ${event.city}, ${event.country}! Details: ${event.event_url || 'https://plie.com'}`,
      });
    } catch (error) {
      console.error('Error sharing event:', error);
    }
  };

  const priceText = event.event_price_from === 0 && event.event_price_to === 0
    ? 'Free Entry'
    : `$${event.event_price_from} - $${event.event_price_to}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Banner Section */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: event.event_profile_img }} style={styles.bannerImage} />
          
          {/* Header Overlay */}
          <View style={styles.headerOverlay}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            
            <View style={styles.rightOverlayActions}>
              <TouchableOpacity style={styles.iconButton} onPress={handleShare}>
                <Text style={styles.headerIconText}>🔗</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.iconButton, styles.favoriteButton]}
                onPress={() => dispatch(toggleFavorite(event))}
              >
                <Text style={[styles.headerIconText, isFavorited && styles.heartActive]}>
                  {isFavorited ? '♥' : '♡'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          {/* Tags */}
          <View style={styles.tagsRow}>
            {event.danceStyles.map((ds) => (
              <View key={ds.ds_id} style={styles.tagCapsule}>
                <Text style={styles.tagText}>{ds.ds_name}</Text>
              </View>
            ))}
          </View>

          {/* Title and Price */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>{event.event_name}</Text>
            <Text style={styles.price}>{priceText}</Text>
          </View>

          <View style={styles.divider} />

          {/* Date & Time */}
          <View style={styles.infoSection}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>📅</Text>
            </View>
            <View style={styles.infoDetails}>
              <Text style={styles.infoTitle}>Date & Time</Text>
              <Text style={styles.infoValue}>{event.readable_from_date}</Text>
              <Text style={styles.infoSubvalue}>Starting at {event.event_date_id % 2 === 0 ? '7:00 PM' : '9:00 PM'}</Text>
            </View>
          </View>

          {/* Location */}
          <View style={styles.infoSection}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>📍</Text>
            </View>
            <View style={styles.infoDetails}>
              <Text style={styles.infoTitle}>Location</Text>
              <Text style={styles.infoValue}>{event.city}, {event.country}</Text>
              <Text style={styles.infoSubvalue}>Main Ballroom & Dance Hall</Text>
            </View>
          </View>

          {/* Static Map Mockup */}
          <View style={styles.mapContainer}>
            <View style={styles.mockMap}>
              <Text style={styles.mapPin}>📍</Text>
              <Text style={styles.mockMapText}>Interactive Map Preview</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionHeader}>About the Event</Text>
          <Text style={styles.descriptionText}>
            {event.description || 
              `Join us for the ultimate dance experience! This event features world-class instructors, social dancing workshops, and performances. Whether you are a beginner or an advanced dancer, there's something for everyone to elevate their movement.`}
          </Text>

          {/* Organizer Card */}
          <Text style={styles.sectionHeader}>Organizer</Text>
          <View style={styles.organizerCard}>
            <View style={styles.organizerAvatar}>
              <Text style={styles.organizerLetter}>P</Text>
            </View>
            <View style={styles.organizerInfo}>
              <Text style={styles.organizerName}>Pliē Dance Productions</Text>
              <Text style={styles.organizerRole}>Official Host & Promoter</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.bookButton} onPress={handleShare}>
          <Text style={styles.bookButtonText}>Share Event Details</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageContainer: {
    position: 'relative',
    height: 300,
    width: width,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E5EA',
  },
  headerOverlay: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 20 : 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  rightOverlayActions: {
    flexDirection: 'row',
  },
  favoriteButton: {
    marginLeft: 10,
  },
  headerIconText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  heartActive: {
    color: '#FF3B30',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tagCapsule: {
    backgroundColor: '#EAE9E4',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    color: '#1E1E1E',
    fontWeight: '600',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    flex: 1,
    paddingRight: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00875A',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 10,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  infoIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  infoIcon: {
    fontSize: 18,
  },
  infoDetails: {
    marginLeft: 14,
  },
  infoTitle: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 15,
    color: '#1E1E1E',
    fontWeight: '600',
    marginTop: 2,
  },
  infoSubvalue: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 1,
  },
  mapContainer: {
    height: 150,
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 16,
    marginBottom: 24,
  },
  mockMap: {
    flex: 1,
    backgroundColor: '#EBEAE5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  mapPin: {
    fontSize: 32,
    marginBottom: 8,
  },
  mockMapText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 22,
    marginBottom: 24,
  },
  organizerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    marginBottom: 20,
  },
  organizerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  organizerLetter: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  organizerInfo: {
    marginLeft: 14,
  },
  organizerName: {
    fontSize: 15,
    color: '#1E1E1E',
    fontWeight: 'bold',
  },
  organizerRole: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  bookButton: {
    backgroundColor: '#000000',
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
