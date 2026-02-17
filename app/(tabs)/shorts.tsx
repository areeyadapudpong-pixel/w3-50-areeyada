import { AntDesign, FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function ShortsScreen() {
  return (
    <View style={styles.container}>
      
      <ImageBackground 
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_CSOsc7jI5C3Yx2Hmi3phWxqtP1PIU6zRqQ&s' }} 
        style={styles.backgroundVideo}
      >
       
        <View style={styles.topHeader}>
          <Ionicons name="search" size={28} color="white" />
          <MaterialIcons name="more-vert" size={28} color="white" />
        </View>

        
        <View style={styles.rightSidebar}>
          <TouchableOpacity style={styles.actionBtn}>
            <AntDesign name="like" size={30} color='white' />
            <Text style={styles.actionText}>6.4 K</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn}>
            <AntDesign name="dislike" size={30} color="white" />
            <Text style={styles.actionText}>ไม่ชอบ</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <FontAwesome name="commenting-o" size={30} color="white" />
            <Text style={styles.actionText}>1.4K</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <FontAwesome name="share" size={28} color="white" />
            <Text style={styles.actionText}>แชร์</Text>
          </TouchableOpacity>
        </View>

        
        <View style={styles.bottomInfo}>
          <View style={styles.channelRow}>
            <Image source={{ uri: 'https://img.freepik.com/free-photo/young-beautiful-woman-with-cosmos-flower_335224-959.jpg?semt=ais_user_personalization&w=740&q=80' }} style={styles.avatar} />
            <Text style={styles.channelName}>@อารีญาดา ผุดผ่อง</Text>
            <TouchableOpacity style={styles.subscribeBtn}>
              <Text style={styles.subscribeText}>ติดตาม</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.videoTitle}>กดติดตามกันไว้นะคะ ความรูัน่าคิด </Text>
          <Text style={styles.commissionText}>ได้รับค่าคอมมิชชัน</Text>
        </View>
      </ImageBackground>
    </View>

    
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  backgroundVideo: { flex: 1, justifyContent: 'flex-end' },
  topHeader: { position: 'absolute', top: 50, right: 15, flexDirection: 'row', gap: 20 },
  rightSidebar: { position: 'absolute', right: 10, bottom: 100, alignItems: 'center' },
  actionBtn: { alignItems: 'center', marginBottom: 20 },
  actionText: { color: 'white', fontSize: 12, marginTop: 5 },
  bottomInfo: { padding: 15, marginBottom: 20 },
  channelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
  channelName: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  subscribeBtn: { backgroundColor: 'white', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginLeft: 10 },
  subscribeText: { color: 'black', fontWeight: 'bold', fontSize: 12 },
  videoTitle: { color: 'white', fontSize: 14, marginBottom: 5 },
  commissionText: { color: '#aaa', fontSize: 11 },
});