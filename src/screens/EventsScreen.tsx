import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Share,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setEvents, setLoading, setError } from '../store/eventsSlice';
import { toggleFavorite, Event } from '../store/favoritesSlice';
import { fetchEventsList } from '../services/api';
import { Typography } from '../theme/typography';

interface EventsScreenProps {
  navigation?: any;
}

export const EventsScreen: React.FC<EventsScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);

  const { items: events, loading, error } = useSelector((state: RootState) => state.events);
  const favoriteEvents = useSelector((state: RootState) => state.favorites.items);

  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const loadEvents = async () => {
      if (!token) return;
      dispatch(setLoading(true));
      try {
        const response = await fetchEventsList(token);
        if (response.success && response.data?.events) {
          dispatch(setEvents(response.data.events));
        } else {
          dispatch(setError('Failed to fetch events'));
        }
      } catch (err: any) {
        console.error('Error fetching events:', err);
        dispatch(setError(err.message || 'Something went wrong'));
      }
    };

    loadEvents();
  }, [token, dispatch]);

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

  const isFavorited = (eventDateId: number) => {
    return favoriteEvents.some((fav) => fav.event_date_id === eventDateId);
  };

  // Filter events based on search input
  const filteredEvents = events.filter((event) => {
    const query = searchText.toLowerCase();
    return (
      event.event_name.toLowerCase().includes(query) ||
      event.city.toLowerCase().includes(query) ||
      event.country.toLowerCase().includes(query) ||
      event.danceStyles.some((ds) => ds.ds_name.toLowerCase().includes(query))
    );
  });



  const renderEventItem = ({ item }: { item: Event }) => {
    const hasFavorite = isFavorited(item.event_date_id);

    // Format price prefix as Euro € to match screenshot
    const priceText = item.event_price_from === 0 && item.event_price_to === 0
      ? 'Free'
      : `€${item.event_price_from}${item.event_price_to ? ` - €${item.event_price_to}` : ''}`;

    // Combine event_type (e.g. Workshop) and dance style names into a tag list
    const tagsList = [
      item.isFavorite ? 'Workshop' : 'Festival', // Mock dynamic type classification fallback if event_type not defined
      ...item.danceStyles.map(ds => ds.ds_name)
    ].filter(Boolean);

    console.log("events", events);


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
                  hasFavorite ?
                    require('../assets/liked.png') : require('../assets/unliked.png')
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
          <Text style={styles.welcomeText}>Hello {user?.usr_fname || 'Renzo'}!</Text>
          <Text style={styles.subtitleText}>
            Are you ready to dance? Explore today's movements.
          </Text>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search events..."
              placeholderTextColor="#8E8E93"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* Feed List or States */}
        {loading && events.length === 0 ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#000000" />
            <Text style={styles.loadingText}>Fetching dance events...</Text>
          </View>
        ) : error ? (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => dispatch(setEvents(events))}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : filteredEvents.length === 0 ? (
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>No dance events found.</Text>
          </View>
        ) : (
          <FlatList
            data={filteredEvents}
            keyExtractor={(item, index) => `${item.event_id}-${item.event_date_id}-${index}`}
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
  searchSection: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  searchIcon: {
    fontSize: 16,
    color: '#8E8E93',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1C1C1E',
    height: '100%',
    padding: 0,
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
    right: 6,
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  loadingText: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 12,
    fontFamily: Typography.fontFamily.regular,
  },
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 12,
    fontFamily: Typography.fontFamily.medium,
  },
  retryButton: {
    backgroundColor: '#000000',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Typography.fontFamily.medium,
  },
  emptyText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    fontFamily: Typography.fontFamily.regular,
  },
});
