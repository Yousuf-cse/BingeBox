import { useLocalSearchParams } from 'expo-router/build/hooks'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const Description = () => {
    const {id} = useLocalSearchParams()
  return (
    <View>
      <Text>Movie description: {id} </Text>
    </View>
  )
}

export default Description

const styles = StyleSheet.create({})