import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import tw from 'twrnc'

const EmptyList = ({title="No Expenses yet", message="Add a new Expense to see it in your list."}) => {
  return (
    <View style={tw`flex-1 items-center justify-center p-8 mt-10`}>
      <Text style={tw`text-6xl mb-4`}>📝</Text>
      <Text style={tw`text-xl font-bold text-gray-800 mb-2`}>{title}</Text>
      <Text style={tw`text-base text-gray-500 text-center`}>{message}</Text>
    </View>
  )
}

export default EmptyList

const styles = StyleSheet.create({})