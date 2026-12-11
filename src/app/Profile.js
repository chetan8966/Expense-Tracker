import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { router } from 'expo-router'

const Profile = () => {
  return (
    <View>
      <Button title='Back' onPress={()=>router.back()}/>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})