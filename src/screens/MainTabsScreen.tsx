import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, SafeAreaView } from 'react-native';
import { EventsScreen } from './EventsScreen';
import { FavoritesScreen } from './FavoritesScreen';
import { ProfileScreen } from './ProfileScreen';
import { Typography } from '../theme/typography';

interface MainTabsScreenProps {
  navigation: any;
}

export const MainTabsScreen: React.FC<MainTabsScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<'search' | 'events' | 'favorites' | 'profile'>('events');

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'search':
        // Both Search and Events show the events feed per the user's design pattern
        return <EventsScreen navigation={navigation} />;
      case 'events':
        return <EventsScreen navigation={navigation} />;
      case 'favorites':
        return <FavoritesScreen navigation={navigation} />;
      case 'profile':
        return (
          <ProfileScreen
            onLogout={() => {
              navigation.replace('Login');
            }}
          />
        );
      default:
        return <EventsScreen navigation={navigation} />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.screenContainer}>{renderActiveScreen()}</View>

      {/* 4-Tab Custom Bottom Tab Bar */}
      <SafeAreaView style={styles.tabBarSafeArea}>
        <View style={styles.tabBar}>
          {/* SEARCH TAB */}
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab('search')}
          >
            <Text
              style={[
                styles.tabIcon,
                activeTab === 'search' ? styles.tabIconActive : styles.tabIconInactive,
              ]}
            >
              🔍
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'search' ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              SEARCH
            </Text>
          </TouchableOpacity>

          {/* EVENTS TAB */}
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab('events')}
          >
            <Text
              style={[
                styles.tabIcon,
                activeTab === 'events' ? styles.tabIconActive : styles.tabIconInactive,
              ]}
            >
              📅
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'events' ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              EVENTS
            </Text>
          </TouchableOpacity>

          {/* FAVOURITES TAB */}
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab('favorites')}
          >
            <Text
              style={[
                styles.tabIcon,
                activeTab === 'favorites' ? styles.tabIconActive : styles.tabIconInactive,
              ]}
            >
              ❤️
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'favorites' ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              FAVOURITES
            </Text>
          </TouchableOpacity>

          {/* PROFILE TAB */}
          <TouchableOpacity
            style={styles.tabItem}
            onPress={() => setActiveTab('profile')}
          >
            <Text
              style={[
                styles.tabIcon,
                activeTab === 'profile' ? styles.tabIconActive : styles.tabIconInactive,
              ]}
            >
              👤
            </Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'profile' ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              PROFILE
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  screenContainer: {
    flex: 1,
  },
  tabBarSafeArea: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 8,
  },
  tabBar: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 4,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabIconActive: {
    opacity: 1,
  },
  tabIconInactive: {
    opacity: 0.4,
  },
  tabLabel: {
    fontSize: 10,
    fontFamily: Typography.fontFamily.medium,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: '#000000',
  },
  tabLabelInactive: {
    color: '#8E8E93',
  },
});
