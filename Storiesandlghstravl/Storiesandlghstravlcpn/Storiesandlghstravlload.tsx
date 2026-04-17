// loader html

import WebView from 'react-native-webview';

import {Animated, Image, ScrollView, StyleSheet, View} from 'react-native';
import React, {useEffect} from 'react';

import {useNavigation} from '@react-navigation/native';

const av = new Animated.Value(0);
av.addListener(() => {
  return;
});

const storiesandlghstravlLoaderHTML = `
 <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body {
            margin: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: transparent;
          }

          .loader {
            width: 48px;
            height: 48px;
            position: relative;
          }

          .loader:before {
            content: '';
            width: 48px;
            height: 5px;
            background: #f0808050;
            position: absolute;
            top: 60px;
            left: 0;
            border-radius: 50%;
            animation: shadow324 0.5s linear infinite;
          }

          .loader:after {
            content: '';
            width: 100%;
            height: 100%;
            background: #f08080;
            position: absolute;
            top: 0;
            left: 0;
            border-radius: 4px;
            animation: jump7456 0.5s linear infinite;
          }

          @keyframes jump7456 {
            15% {
              border-bottom-right-radius: 3px;
            }

            25% {
              transform: translateY(9px) rotate(22.5deg);
            }

            50% {
              transform: translateY(18px) scale(1, .9) rotate(45deg);
              border-bottom-right-radius: 40px;
            }

            75% {
              transform: translateY(9px) rotate(67.5deg);
            }

            100% {
              transform: translateY(0) rotate(90deg);
            }
          }

          @keyframes shadow324 {
            0%, 100% {
              transform: scale(1, 1);
            }

            50% {
              transform: scale(1.2, 1);
            }
          }
        </style>
      </head>
      <body>
        <div class="loader"></div>
      </body>
    </html>
`;

const Storiesandlghstravlload = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const storiesandlghstravlTimer = setTimeout(() => {
      navigation.navigate('Storiesandlghstravlonb' as never);
    }, 6000);

    return () => clearTimeout(storiesandlghstravlTimer);
  }, [navigation]);

  return (
    <View style={styles.storiesandlghstravlImageBg}>
      <ScrollView
        contentContainerStyle={styles.storiesandlghstravlScrollContent}
        showsVerticalScrollIndicator={false}>
        <View
          style={{
            alignItems: 'center',
            flex: 1,
            justifyContent: 'center',
            height: 550,
          }}>
          <Image source={require('../../assets/i/storiesandlgload.png')} />
        </View>
        <View style={styles.storiesandlghstravlWebviewDock}>
          <WebView
            originWhitelist={['*']}
            source={{html: storiesandlghstravlLoaderHTML}}
            style={styles.storiesandlghstravlWebview}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Storiesandlghstravlload;

const styles = StyleSheet.create({
  storiesandlghstravlImageBg: {
    flex: 1,
    backgroundColor: '#000',
  },
  storiesandlghstravlScrollContent: {
    flexGrow: 1,
  },
  storiesandlghstravlWebviewDock: {
    alignItems: 'center',
    flex: 1,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 20,
  },
  storiesandlghstravlWebview: {
    backgroundColor: 'transparent',
    width: 260,
    height: 150,
  },
});
