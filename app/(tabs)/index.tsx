import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeFeed() {
  return (
    <View style={styles.container}>
      {/* Header ส่วนบน */}
      <View style={styles.header}>
        <Text style={styles.logoText}>YouTube</Text>
        <View style={styles.headerIcons}>
          <MaterialCommunityIcons name="cast" size={24} color="black" style={styles.icon} />
          <View style={styles.notificationBadge}>
            <Ionicons name="notifications-outline" size={24} color="black" style={styles.icon} />
            <View style={styles.badge}><Text style={styles.badgeText}>9+</Text></View>
          </View>
          <Ionicons name="search" size={24} color="black" style={styles.icon} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ตัวอย่างการ์ดวิดีโอ (The Ghost Radio ตามภาพ) */}
        <View style={styles.videoCard}>
          <Image 
            source={{ uri: 'https://i.ytimg.com/vi/JC7MOyxh2s4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBY18ETU20YIgQ_A6gvWjkwp4U1qQ' }} 
            style={styles.thumbnail} 
          />
          <View style={styles.videoInfo}>
            <View style={styles.channelIconPlaceholder}>
              <Text style={styles.iconText}>G</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                ฉันหลงรักตาหนุ่มนี้เมื่อไหร่  | 17 ม.ค. 69 |
              </Text>
              <Text style={styles.videoSub}>
                • การดู 7.9 แสน ครั้ง • 4 สัปดาห์ที่ผ่านมา
              </Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>

        <View style={styles.videoCard}>
          <Image 
            source={{ uri: 'https://i.ytimg.com/vi/6EH3CVPmDuA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDtOCDQVW2_dIzei8qQnp-8UYdJ3Q' }} 
            style={styles.thumbnail} 
          />
          <View style={styles.videoInfo}>
            <View style={styles.channelIconPlaceholder}>
              <Text style={styles.iconText}>G</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                รักข้างรั้ว • คุณเถื่อน | 5 ก.ย. 66 | THE GHOST RADIO
              </Text>
              <Text style={styles.videoSub}>
                TheghostradioOfficial • การดู 2.9 ล้าน ครั้ง • 3 สัปดาห์ที่ผ่านมา
              </Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>

        
        <View style={styles.videoCard}>
          <Image 
  /* ลบลิงก์ placeholder.co เดิมออก แล้ววางลิงก์ใหม่ลงไปในเครื่องหมาย ' ' */
  source={{ uri: 'https://i.ytimg.com/vi/FDjaT5Zaltw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB0cbhtKpzosDVdH9s2OR-7CAelow' }} 
  style={styles.thumbnail}
  resizeMode="cover"
/>

          <View style={styles.videoInfo}>
            <View style={styles.channelIconPlaceholder}>
              <Text style={styles.iconText}>G</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                
            ฉันเป็นเศฐรธีที่เอาเเต่ใจ | 26 ม.ค. 67 | 
              </Text>
              <Text style={styles.videoSub}>
                • การดู 1.9 เเสน ครั้ง • 1 เดือนที่ผ่านมา
              </Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>
        
        <View style={styles.videoCard}>
          <Image 
            source={{ uri: 'https://i.ytimg.com/vi/wnVyNv8f4KI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC6qbua-grAq50KGBec6jWp2SgRrw' }} 
            style={styles.thumbnail} 
          />
          <View style={styles.videoInfo}>
            <View style={styles.channelIconPlaceholder}>
              <Text style={styles.iconText}>G</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                เพื่อเธอ • คุณยอด | 18 พ.ค. 67 | THE GHOST RADIO
              </Text>
              <Text style={styles.videoSub}>
                Shoock Tonight • การดู 5.9 หมื่น ครั้ง • 2 เดือนที่ผ่านมา
              </Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>

              <View style={styles.videoCard}>
          <Image 
            source={{ uri: 'https://i.ytimg.com/vi/wvXevg3ecCU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBEPTtSOCEkBHUhACtedSphs9YGGQ' }} 
            style={styles.thumbnail} 
          />
          <View style={styles.videoInfo}>
            <View style={styles.channelIconPlaceholder}>
              <Text style={styles.iconText}>G</Text>
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.videoTitle} numberOfLines={2}>
                ผมเล่นซ่อนเเอบกับใครครับเนี้ย!!  | 18 พ.ค. 67 |
              </Text>
              <Text style={styles.videoSub}>
                • การดู 5.9 เเสน ครั้ง • 2 เดือนที่ผ่านมา
              </Text>
            </View>
            <MaterialIcons name="more-vert" size={20} color="black" />
          </View>
        </View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 45 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 50,
  },
  logoText: { fontSize: 20, fontWeight: 'bold', letterSpacing: -1, color: '#f00' },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginLeft: 18 },
  notificationBadge: { position: 'relative' },
  badge: {
    position: 'absolute',
    right: -4,
    top: -4,
    backgroundColor: '#cc0000',
    borderRadius: 8,
    paddingHorizontal: 4,
    height: 16,
    justifyContent: 'center',
  },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  videoCard: { marginBottom: 15 },
  thumbnail: { width: '100%', height: 210, backgroundColor: '#000' },
  videoInfo: { flexDirection: 'row', padding: 12 },
  channelIconPlaceholder: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  iconText: { color: 'white', fontWeight: 'bold' },
  textContainer: { flex: 1 },
  videoTitle: { fontSize: 15, fontWeight: '500', lineHeight: 20 },
  videoSub: { fontSize: 12, color: '#606060', marginTop: 4 },
});