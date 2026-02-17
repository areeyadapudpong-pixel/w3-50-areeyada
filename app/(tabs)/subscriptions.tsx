
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// ข้อมูลจำลองสำหรับรายชื่อช่องด้านบน
const channels = [
  { id: '1', name: 'Theghos...', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsFOULyRsQYBJ46zGBEUnV1rYYO8L8k_VEQA&s', active: true },
  { id: '2', name: 'นาราเคร...', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7hy7UnEXMptZHRNedxd7cVJmqtfJuarv5kg&s', active: false },
  { id: '3', name: 'SPD NO.1', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0kaGDpqNGCjP4jkBLXyc4hywj2D-Jbf5iYQ&s', active: false },
  { id: '4', name: 'MSA Tha...', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSjB6A08cWwcIh7C37UgnAXQadMPmAbJxGdg&s', active: true },
  { id: '5', name: 'วิทย์-คณิ...', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn4jJQZ646pc7JWC4-VTlCCYNmnNa93PKWyg&s', active: true },
];

// ข้อมูลตัวกรอง
const filters = ['ทั้งหมด', 'วันนี้', 'วิดีโอ', 'Shorts', 'ไลฟ์สด', 'พอดแคสต์'];

export default function SubscriptionsScreen() {
  return (
    <View style={styles.container}>
      {/* ส่วนหัว Header */}
      <View style={styles.header}>
        <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg' }} style={styles.logo} />
        <View style={styles.headerIcons}>
          <MaterialIcons name="cast" size={24} color="black" />
          <View style={styles.notificationBadge}>
            <MaterialIcons name="notifications-none" size={24} color="black" />
            <View style={styles.redDot}><Text style={styles.dotText}>9+</Text></View>
          </View>
          <MaterialIcons name="search" size={24} color="black" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 1. รายชื่อช่อง (Channel List) */}
        <View style={styles.channelContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.channelScroll}>
            {channels.map((item) => (
              <View key={item.id} style={styles.channelItem}>
                <View style={styles.avatarWrapper}>
                  <Image source={{ uri: item.image }} style={styles.channelAvatar} />
                  {item.active && <View style={styles.blueDot} />}
                </View>
                <Text style={styles.channelName} numberOfLines={1}>{item.name}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.viewAllBtn}>
              <Text style={styles.viewAllText}>ทั้งหมด</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* 2. ตัวกรอง (Filters) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContainer}>
          {filters.map((filter, index) => (
            <TouchableOpacity key={index} style={[styles.filterItem, index === 0 && styles.filterActive]}>
              <Text style={[styles.filterText, index === 0 && styles.filterTextActive]}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>เกี่ยวข้องที่สุด</Text>

        {/* 3. รายการวิดีโอ */}
        <View style={styles.videoCard}>
          <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAgBF_EjPeMwr-h-czwDkk4-CicRixWb0I4Q&s' }} style={styles.thumbnail} />
          <View style={styles.durationBadge}><Text style={styles.durationText}>3:03:31</Text></View>
          <View style={styles.videoInfo}>
            <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSjB6A08cWwcIh7C37UgnAXQadMPmAbJxGdg&s' }} style={styles.videoAvatar} />
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>ฉันเกือบเสียเพื่อนเพราะความรัก | รวบรวมเรื่องราวของฉัน</Text>
              <Text style={styles.videoSubTitle}>รวบรวมเรื่องราวของฉัน • การดู 457 ครั้ง • 21 ชั่วโมงที่ผ่านมา</Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>

        <View style={styles.videoCard}>
          <Image source={{ uri: 'https://i.ytimg.com/vi/TXsQt37gm7U/maxresdefault.jpg' }} style={styles.thumbnail} />
          <View style={styles.durationBadge}><Text style={styles.durationText}>3:03:31</Text></View>
          <View style={styles.videoInfo}>
            <Image source={{ uri: 'https://yt3.googleusercontent.com/boiRS8-dHfQ-r1YTSHX9SIP8Ew_ES_d8z9otyV-1e70ufq7mxQaDlPzufyCfX8z2r4kq2Rzz2A=s900-c-k-c0x00ffffff-no-rj' }} style={styles.videoAvatar} />
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>ผมโดนทิ้งครับทุกคน ช่วยด้วย!!</Text>
              <Text style={styles.videoSubTitle}> การดู 1.2 ล้าน ครั้ง • 2 ปีที่ผ่านมา</Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>
        
         <View style={styles.videoCard}>
          <Image source={{ uri: 'https://i.ytimg.com/vi/5CfiVXbdTgY/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBE5oaozs38apwO-2FU54ig7R_cJQ' }} style={styles.thumbnail} />
          <View style={styles.durationBadge}><Text style={styles.durationText}>3:03:31</Text></View>
          <View style={styles.videoInfo}>
            <Image source={{ uri: 'https://yt3.googleusercontent.com/ZEPxYmQJ0hEjzhxES130Sg87GtPb38TkwR2OAGwrD6GS-EXxCWMUmRpEUnjYo147jft3sodLwg=s160-c-k-c0x00ffffff-no-rj' }} style={styles.videoAvatar} />
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>เปิดตัวขนมใหม่ เข้าทุกcjครับบบบบบ</Text>
              <Text style={styles.videoSubTitle}> การดู 1.5 ล้าน ครั้ง • 2 ปีที่ผ่านมา</Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, paddingTop: 40, height: 90 },
  logo: { width: 90, height: 20, resizeMode: 'contain' },
  headerIcons: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  notificationBadge: { position: 'relative' },
  redDot: { position: 'absolute', top: -5, right: -5, backgroundColor: 'red', borderRadius: 10, paddingHorizontal: 4 },
  dotText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  channelContainer: { paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  channelScroll: { paddingHorizontal: 10, alignItems: 'center' },
  channelItem: { alignItems: 'center', width: 75 },
  avatarWrapper: { position: 'relative' },
  channelAvatar: { width: 55, height: 55, borderRadius: 27.5, backgroundColor: '#eee', borderWidth: 1, borderColor: '#ccc' },
  blueDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, backgroundColor: '#3ea6ff', borderRadius: 6, borderWidth: 2, borderColor: 'white' },
  channelName: { fontSize: 11, marginTop: 5, color: '#606060' },
  viewAllBtn: { paddingHorizontal: 15 },
  viewAllText: { color: '#065fd4', fontWeight: 'bold' },
  filterContainer: { padding: 10, gap: 8 },
  filterItem: { backgroundColor: '#f2f2f2', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  filterActive: { backgroundColor: 'black' },
  filterText: { fontSize: 14, fontWeight: '500' },
  filterTextActive: { color: 'white' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', padding: 15 },
  videoCard: { marginBottom: 20 },
  thumbnail: { width: '100%', height: 220, backgroundColor: '#eee' },
  durationBadge: { position: 'absolute', bottom: 80, right: 10, backgroundColor: 'rgba(0,0,0,0.8)', padding: 2, borderRadius: 4 },
  durationText: { color: 'white', fontSize: 12 },
  videoInfo: { flexDirection: 'row', padding: 12, gap: 10 },
  videoAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#eee' },
  textContainer: { flex: 1 },
  videoTitle: { fontSize: 15, fontWeight: '500', lineHeight: 20 },
  videoSubTitle: { fontSize: 12, color: '#606060', marginTop: 4 },
});