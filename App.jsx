import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// Components
import FirstComponent from './src/components/First';
import JSX from './src/components/JSX';
import OnPress from './src/components/OnPress';
import UseStateHook from './src/components/UseStateHook';
import Props from './src/components/Props';
import InputText from './src/components/inputText';
import Styling from './src/components/Styling';
import FlatListScreen from './src/components/FlatListScreen';
import SectionListScreen from './src/components/sectionListScreen';
import LoginForm from './src/components/LoginForm';
import ContactListSCreen from './src/screens/Contact/ContactListSCreen';
import Gird from './src/components/Gird';
import ClassComponents from './src/components/ClassCompnents';
import UseEffectHook from './src/components/UseEffectHook';
import UseEffectHookUpdatingPhase from './src/components/UseEffectHookUpdatingPhase';
import UseEffectHookUnmountingPhase from './src/components/UseEffectHookUnmountingPhase';
import HideShowToggle from './src/components/HideShowToggle';
import StyleWithButton from './src/components/StyleWithButton';
import Loader from './src/components/Loader';
import PressableComponent from './src/components/PressableComponent';
import StatusBarExample from './src/components/StatusBarExample';
import UseRefHook from './src/components/UseRefHook';
import ModalDailogBox from './src/components/ModalDailogBox';
import AlertExample from './src/components/AlertExample';
import GET_API from './src/components/GET_API';
import POST_API from './src/components/POST_API';
import PutApi from './src/components/PutApi';
import PatchApi from './src/components/PatchApi';
import DeleteApi from './src/components/DeleteApi';
import GETListAPI from './src/components/GETListAPI';
import PlatFormExample from './src/components/PlatFormExample';
import SearchBar from './src/components/SearchBar';

const App = () => {
  return (
    <View style={{ flex: 1, backgroundColor: 'white', padding: 20 }}>
      <Text style={{ fontSize: 30, marginBottom: 25 }}>Welcome To Apna College</Text>
      <Text style={{ fontSize: 40, marginBottom: 20, textAlign: 'center' }}>Code by Ali</Text>
      <Text style={{ fontSize: 26, marginBottom: 30 }}>Welcome Back at SmarT Tutor</Text>
      <Text style={{ fontSize: 30, marginBottom: 30 }}>Developer Ali Raza</Text>

      <TouchableOpacity
        style={{
          backgroundColor: 'green',
          marginBottom: 30,
          padding: 20,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 30 }}>Tap Here</Text>
      </TouchableOpacity>

      {/* Components */}
      <FirstComponent />
      <JSX />
      <OnPress />
      <UseStateHook />
      <Props />
      <InputText />
      <Styling />
      <FlatListScreen />
      <SectionListScreen />
      <LoginForm />
      <ContactListSCreen />
      <Gird />
      <ClassComponents />
      <UseEffectHook />
      <UseEffectHookUpdatingPhase />
      <UseEffectHookUnmountingPhase />
      <HideShowToggle />
      <StyleWithButton />
      <Loader />
      <PressableComponent />
      <StatusBarExample />
      <UseRefHook />
      <ModalDailogBox />
      <AlertExample />
      <GET_API />
      <POST_API />
      <PutApi />
      <PatchApi />
      <DeleteApi />
      <GETListAPI />
      <PlatFormExample />
      <SearchBar />

      <TouchableOpacity
        style={{
          backgroundColor: 'green',
          marginTop: 20,
          padding: 8,
          borderRadius: 18,
          alignItems: 'center',
          width: 170,
          alignSelf: 'center',
        }}
      >
        <Text style={{ fontSize: 20 }}>Press Here</Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;