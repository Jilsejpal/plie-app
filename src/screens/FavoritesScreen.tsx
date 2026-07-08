import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Share,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { toggleFavorite, Event } from '../store/favoritesSlice';
import { Typography } from '../theme/typography';

interface FavoritesScreenProps {
  navigation?: any;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const favoriteEvents = useSelector((state: RootState) => state.favorites.items);

  const handleShare = async (event: Event) => {
    try {
      await Share.share({
        title: event.event_name,
        message: `Check out this event: ${event.event_name} in ${event.city}, ${event.country}! Details: ${event.event_url || 'https://plie.com'}`,
      });
    } catch (error) {
      console.error('Error sharing event:', error);
    }
  };

  const renderEventItem = ({ item }: { item: Event }) => {
    // Format price prefix as Euro € to match screenshot
    const priceText = item.event_price_from === 0 && item.event_price_to === 0
      ? 'Free'
      : `€${item.event_price_from}${item.event_price_to ? ` - €${item.event_price_to}` : ''}`;

    const tagsList = [
      'Favorites',
      ...item.danceStyles.map(ds => ds.ds_name)
    ].filter(Boolean);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => navigation?.navigate('EventDetails', { event: item })}
        style={styles.card}
      >
        <View style={styles.cardContent}>
          {/* Left Column: Image with overlays */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: item.event_profile_img }}
              style={styles.eventImage}
              resizeMode="cover"
            />
            {/* Absolute overlay top action buttons */}
            <View style={styles.imageOverlayButtons}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleShare(item)}
                style={styles.overlayIconContainer}
              >
                <Image style={styles.like} source={
                  require('../assets/share.png')
                } />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => dispatch(toggleFavorite(item))}
                style={styles.overlayIconContainer}
              >
                <Image style={styles.like} source={
                  require('../assets/liked.png')
                } />
              </TouchableOpacity>
            </View>
          </View>

          {/* Right Column: Event Info */}
          <View style={styles.detailsContainer}>
            {/* Tag Capsules Row */}
            <View style={styles.tagsContainer}>
              {tagsList.slice(0, 4).map((tag, idx) => (
                <View key={idx} style={styles.tagCapsule}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>

            {/* Title */}
            <Text style={styles.eventTitle} numberOfLines={2}>
              {item.event_name}
            </Text>

            {/* Location */}
            <View style={styles.locationRow}>
              <Text style={styles.locationPin}>📍</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                {item.city}, {item.country}
              </Text>
            </View>

            {/* Date & Price Row */}
            <View style={styles.cardFooter}>
              <View style={styles.dateRow}>
                <Text style={styles.calendarIcon}>📅</Text>
                <Text style={styles.dateText}>{item.readable_from_date}</Text>
              </View>
              <Text style={styles.priceText}>{priceText}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Centered Top Header Bar */}
      <View style={styles.topHeaderBar}>
        <Text style={styles.topHeaderTitle}>Pliē</Text>
      </View>

      <View style={styles.container}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Favorites</Text>
          <Text style={styles.subtitleText}>Your bookmarked events list</Text>
        </View>

        {favoriteEvents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyHeart}>♡</Text>
            <Text style={styles.emptyText}>No favorites yet.</Text>
            <Text style={styles.emptySubtext}>
              Tap the heart icon on any event to save it here.
            </Text>
          </View>
        ) : (
          <FlatList
            data={favoriteEvents}
            keyExtractor={(item) => `${item.event_date_id}`}
            renderItem={renderEventItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  like: {
    width: 26,
    height: 26
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Header has white background
  },
  topHeaderBar: {
    height: 56,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  topHeaderTitle: {
    fontSize: 24,
    color: '#000000',
    fontFamily: Typography.fontFamily.logo,
    letterSpacing: -0.5,
  },
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6', // Main content has off-white alabaster background
    paddingHorizontal: 16,
  },
  welcomeSection: {
    marginTop: 24,
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 26,
    color: '#000000',
    fontFamily: Typography.fontFamily.bold,
  },
  subtitleText: {
    fontSize: 14,
    color: '#3A3A3C',
    marginTop: 6,
    fontFamily: Typography.fontFamily.regular,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    padding: 10,
  },
  imageWrapper: {
    position: 'relative',
    width: 110,
    height: 110,
  },
  eventImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#F2F2F7',
  },
  imageOverlayButtons: {
    position: 'absolute',
    top: 6,
    left: 6,
    flexDirection: 'row',
  },
  overlayIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  overlayIconText: {
    fontSize: 13,
    color: '#1C1C1E',
    fontWeight: 'bold',
  },
  overlayHeartActive: {
    color: '#FF3B30',
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagCapsule: {
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginRight: 5,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 10,
    color: '#8E8E93',
    fontFamily: Typography.fontFamily.medium,
  },
  eventTitle: {
    fontSize: 15,
    color: '#000000',
    fontFamily: Typography.fontFamily.bold,
    lineHeight: 18,
    marginVertical: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationPin: {
    fontSize: 12,
    color: '#8E8E93',
    marginRight: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#8E8E93',
    fontFamily: Typography.fontFamily.regular,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    fontSize: 12,
    color: '#8E8E93',
    marginRight: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#8E8E93',
    fontFamily: Typography.fontFamily.regular,
  },
  priceText: {
    fontSize: 13,
    color: '#1C1C1E',
    fontFamily: Typography.fontFamily.bold,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 80,
  },
  emptyHeart: {
    fontSize: 70,
    color: '#D1D1D6',
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#1E1E1E',
    marginBottom: 8,
    fontFamily: Typography.fontFamily.bold,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 40,
    fontFamily: Typography.fontFamily.regular,
  },
});
