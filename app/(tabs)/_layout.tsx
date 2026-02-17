import { Tabs } from 'expo-router';
import { StyleSheet, Text, View, } from 'react-native';
// รวม Import ไอคอนทุกตัวที่ต้องใช้ไว้ที่นี่ที่เดียว
import {
  MaterialCommunityIcons,
  MaterialIcons
} from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#000',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'หน้าแรก',
          tabBarIcon: ({ focused }) => (
            <MaterialCommunityIcons name={focused ? "home" : "home-outline"} size={26} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="shorts"
        options={{
          title: 'Shorts',
          tabBarIcon: () => (
            <MaterialCommunityIcons name="play-box-multiple-outline" size={24} color="black" />
          ),
        }}
      />
      
        <Tabs.Screen

        name="add"

        options={{

          title: '',

          tabBarIcon: () => (

            // แก้จาก pluscircleo เป็น pluscircle (ลบตัว o ออก) เพื่อลบเส้นแดงครับ

            <MaterialCommunityIcons name="plus-circle" size={34} color="black" style={{ marginTop: 5 }} />

          ),

        }}

      />
      <Tabs.Screen
        name="subscriptions"
        options={{
          title: 'การติดตาม',
          tabBarIcon: () => (
            <MaterialIcons name="subscriptions" size={24} color="black" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'คุณ',
          tabBarIcon: () => (
            <View style={styles.profileIcon}>
              <Text style={styles.profileText}>S</Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f2f2f2',
    paddingBottom: 8,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '400',
  },
  profileIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#9c27b0', // สีม่วงตามภาพ
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});