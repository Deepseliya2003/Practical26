import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../../redux/slices/favoriteSlice';

const HomeScreen = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userImage, setUserImage] = useState(null);
  const [imageError, setImageError] = useState({});

  const dispatch = useDispatch();

const favoriteList = useSelector(state => state.favorites.favorites);


  // Fetch events from API
  const fetchEvents = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('token');

      const response = await axios.post(
        'https://techeruditestaging.com/projects/plie-api/public/api/events-listing',
        {}, // request body
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log(response.data);

      setEvents(response.data.data?.events || []);
    } catch (error) {
      console.log('Axios Error:', error.response?.data || error.message);
      Alert.alert('Error', 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  // Initial load and refresh
  useEffect(() => {
    fetchEvents();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEvents();
    setRefreshing(false);
  };

  // Pick image from gallery

  // Render event card
  const renderEventCard = ({ item }) => {
     const isFavorite = favoriteList.some(
    fav => fav.event_date_id === item.event_date_id,
  );
    return (
      <TouchableOpacity activeOpacity={0.8} style={styles.card}>
        {/* Event Image */}
        <View style={styles.imageContainer}>
          {item.event_profile_img && !imageError[item.event_date_id] ? (
            <Image
              source={{ uri: item.event_profile_img }}
              style={styles.cardImage}
              resizeMode="cover"
              onError={() =>
                setImageError(prev => ({
                  ...prev,
                  [item.event_date_id]: true,
                }))
              }
            />
          ) : (
            <MaterialCommunityIcons
              name="account-circle"
              size={72}
              color="#C4C4C4"
            />
          )}
        </View>

        {/* Event Details */}
        <View style={styles.cardBody}>
          <Text numberOfLines={1} style={styles.title}>
            {item.event_name}
          </Text>

          <Text style={styles.date}>
            {item.readable_from_date}
            {item.readable_to_date ? ` - ${item.readable_to_date}` : ''}
          </Text>

          <Text style={styles.location}>
            {item.city}, {item.country}
          </Text>

          <View style={styles.tagRow}>
            {item.keywords?.slice(0, 2).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Right Side Icons */}
        <View style={styles.rightContainer}>
          {/* Top Right Arrow */}
          <TouchableOpacity style={styles.arrowButton}>
            <Ionicons name="chevron-forward" size={22} color="#777" />
          </TouchableOpacity>

          {/* Bottom Icons */}
          <View style={styles.bottomIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Feather name="share" size={18} color="#777" />
            </TouchableOpacity>

           <TouchableOpacity
  style={styles.iconButton}
  onPress={() => dispatch(toggleFavorite(item))}
>
  <Ionicons
    name={isFavorite ? 'heart' : 'heart-outline'}
    size={22}
    color={isFavorite ? 'red' : '#00C853'}
  />
</TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // Loading screen
  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#FF6B6B" />
          <Text style={styles.loaderText}>Loading dance events...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        renderItem={renderEventCard}
        keyExtractor={(item, index) =>
          `${item.event_id}_${item.event_date_id}_${index}`
        }
        ListHeaderComponent={
          <View style={styles.header}>
            {/* User Profile Section */}
            <View style={styles.profileSection}>
              <View>
                <Text style={styles.greeting}>Hello Renzo!</Text>
                <Text style={styles.subGreeting}>Are you ready to dance?</Text>
              </View>

              {/* User Image Upload */}
            </View>

            {/* Section Title */}
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No events found</Text>
            <TouchableOpacity style={styles.retryButton} onPress={fetchEvents}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF6B6B"
          />
        }
        scrollIndicatorInsets={{ right: 1 }}
        showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

export default HomeScreen;
