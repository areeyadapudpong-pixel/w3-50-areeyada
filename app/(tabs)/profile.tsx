
import { AntDesign, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* 1. ส่วนหัว Header Icons */}
      <View style={styles.header}>
        <View style={styles.headerRight}>
          <MaterialIcons name="cast" size={24} color="black" />
          <View style={styles.notificationContainer}>
            <MaterialIcons name="notifications-none" size={24} color="black" />
            <View style={styles.redDot}><Text style={styles.dotText}>9+</Text></View>
          </View>
          <MaterialIcons name="search" size={24} color="black" />
          <Ionicons name="settings-outline" size={24} color="black" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 2. ข้อมูลโปรไฟล์ */}
        <View style={styles.profileSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarTextLarge}>S</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>sasa maimai</Text>
            <Text style={styles.userHandle}>@sasamaimai1522 • ดูช่อง {'>'}</Text>
          </View>
        </View>

        {/* 3. ปุ่มเมนูทางลัด (สลับบัญชี, Google, ไม่ระบุตัวตน) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.shortcutScroll}>
          <TouchableOpacity style={styles.shortcutBtn}>
            <MaterialCommunityIcons name="account-switch-outline" size={20} color="black" />
            <Text style={styles.shortcutText}>สลับบัญชี</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shortcutBtn}>
            <AntDesign name="google" size={18} color="black" />
            <Text style={styles.shortcutText}>บัญชี Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shortcutBtn}>
            <MaterialCommunityIcons name="incognito" size={20} color="black" />
            <Text style={styles.shortcutText}>เปิดโหมดไม่ระบุตัวตน</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* 4. ประวัติการเข้าชม (History) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>ประวัติการเข้าชม</Text>
          <TouchableOpacity style={styles.viewAllBtn}>
            <Text style={styles.viewAllText}>ดูทั้งหมด</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.historyScroll}>
          <VideoItem title="how to make ribbon flowers 💙" sub="Javi's_floral" />
          <VideoItem title="زهرة عباد الشمس رائعة..." sub="Rose عالم الورود" />
          <VideoItem title="คืนค้างแรม | 31 ม.ค. 69" sub="Theghostradio" />
        </ScrollView>

        {/* 5. รายการเมนูด้านล่าง */}
        <View style={styles.menuList}>
          <MenuItem icon="play-box-outline" title="วิดีโอของคุณ" />
          <MenuItem icon="download-outline" title="การดาวน์โหลด" check />
          <MenuItem icon="movie-outline" title="ภาพยนตร์" />
        </View>

        <View style={styles.premiumSection}>
            <MenuItem icon="youtube" title="สมัคร YouTube Premium" color="#ff0000" />
        </View>
      </ScrollView>
    </View>
  );
}

// Component ย่อยสำหรับรายการวิดีโอ
const VideoItem = ({ title, sub }: { title: string, sub: string }) => (
  <View style={styles.videoItem}>
    <View style={styles.videoThumbnail}>
     
        <View style={styles.shortsBadge}>
            <MaterialCommunityIcons name="google-play" size={14} color="white" />
        </View>
    </View>
    <Text style={styles.videoTitle} numberOfLines={2}>{title}</Text>
    <Text style={styles.videoSub}>{sub}</Text>
  </View>
);

// Component ย่อยสำหรับเมนูรายการ
const MenuItem = ({ icon, title, check, color = "black" }: any) => (
  <TouchableOpacity style={styles.menuItem}>
    <MaterialCommunityIcons name={icon} size={26} color={color} />
    <Text style={styles.menuText}>{title}</Text>
    {check && <MaterialCommunityIcons name="check-circle" size={20} color="black" style={{marginLeft: 'auto'}} />}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { height: 90, paddingTop: 40, paddingHorizontal: 15, alignItems: 'flex-end' },
  headerRight: { flexDirection: 'row', gap: 20, alignItems: 'center' },
  notificationContainer: { position: 'relative' },
  redDot: { position: 'absolute', top: -5, right: -5, backgroundColor: '#ff0000', borderRadius: 10, paddingHorizontal: 4 },
  dotText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  profileSection: { flexDirection: 'row', padding: 15, alignItems: 'center' },
  avatarLarge: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#9c27b0', justifyContent: 'center', alignItems: 'center' },
  avatarTextLarge: { color: 'white', fontSize: 30, fontWeight: 'bold' },
  profileInfo: { marginLeft: 15 },
  userName: { fontSize: 24, fontWeight: 'bold' },
  userHandle: { fontSize: 14, color: '#606060', marginTop: 4 },
  shortcutScroll: { paddingLeft: 15, paddingVertical: 10, gap: 10 },
  shortcutBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f2f2f2', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, gap: 5 },
  shortcutText: { fontWeight: '500', fontSize: 13 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15, marginTop: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  viewAllBtn: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  viewAllText: { fontSize: 12, fontWeight: 'bold' },
  historyScroll: { paddingLeft: 15, paddingVertical: 15, gap: 12 },
  videoItem: { width: 140 },
  videoThumbnail: { width: 140, height: 80, backgroundColor: '#eee', borderRadius: 8, position: 'relative' },
  shortsBadge: { position: 'absolute', bottom: 5, right: 5 },
  videoTitle: { fontSize: 13, marginTop: 8, fontWeight: '400' },
  videoSub: { fontSize: 11, color: '#606060', marginTop: 2 },
  menuList: { marginTop: 20, borderTopWidth: 0.5, borderTopColor: '#eee' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 20 },
  menuText: { fontSize: 16 },
  premiumSection: { borderTopWidth: 8, borderTopColor: '#f2f2f2', marginBottom: 50 }
});