import React from 'react';
import {
  View,
  FlatList,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import styles from "./styles"

const ProfileScreen = () => {
  const favorites = useSelector(state => state.favorites.favorites);

  const ProfileHeader = () => (
    <View style={styles.headerCard}>
      {/* Avatar + name row */}
      <View style={styles.avatarRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitials}>{'Hello Renzo'}</Text>
          <Text style={styles.avatarInitials1}>{'Are you ready to dance'}</Text>
        </View>
        <View style={{ flex: 1 }}></View>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity activeOpacity={0.8} style={styles.card}>
      {/* Event image */}
      <View style={styles.imageContainer}>
        {item.event_profile_img ? (
          <Image
            source={{ uri: item.event_profile_img }}
            style={styles.cardImage}
          />
        ) : (
          <MaterialCommunityIcons
            name="account-circle"
            size={56}
            color="#C4C4C4"
          />
        )}
      </View>

      {/* Event info */}
      <View style={styles.cardBody}>
        <Text numberOfLines={1} style={styles.title}>
          {item.event_name}
        </Text>
        <Text style={styles.date}>
          {item.readable_from_date}
          {item.readable_to_date ? ` – ${item.readable_to_date}` : ''}
        </Text>
        <Text style={styles.location}>
          {item.city}, {item.country}
        </Text>
        <View style={styles.tagRow}>
          {item.keywords?.slice(0, 3).map((tag, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Right actions */}
      <View style={styles.rightContainer}>
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
        <View style={styles.bottomIcons}>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Feather name="share" size={16} color="#8E8E93" />
          </TouchableOpacity>
          <Ionicons name="heart" size={20} color="#34C759" />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={item => item.event_date_id.toString()}
        ListHeaderComponent={
          <>
            <ProfileHeader />
            <Text style={styles.sectionTitle}>Favourite Events</Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={52} color="#C7C7CC" />
            <Text style={styles.emptyText}>No favourite events yet</Text>
            <Text style={styles.emptySubText}>
              Events you heart will appear here
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
};



export default ProfileScreen;
