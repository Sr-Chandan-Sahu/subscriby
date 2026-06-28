import { styled } from 'nativewind'
import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView as _SafeAreaView } from 'react-native-safe-area-context'
const SafeAreaView = styled(_SafeAreaView)

const subscriptions = () => {
    return (
        <SafeAreaView className='flex-1 bg-background p-5'>
            <View className="home-header">
                <Text className="text-xl font-bold text-success">WelCome to Subscriby 🤗</Text>
            </View>
        </SafeAreaView>
    )
}

export default subscriptions