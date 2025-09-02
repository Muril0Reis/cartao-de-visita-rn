import React from 'react';
import { View } from 'react-native';
import CartaoVisita from './componentes/CartaoVisita';
import Estilos from './estilos/Estilos';

export default function App() {
  return (
    <View style={Estilos.container}>
      <CartaoVisita />
    </View>
  );
}
