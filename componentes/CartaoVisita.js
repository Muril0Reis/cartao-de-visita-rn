import React from 'react';
import { View, Text, Pressable, Linking, Alert, Image, ImageBackground } from 'react-native';
import Estilos from '../estilos/Estilos';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';

export default function CartaoVisita() {
  const enviarEmail = async () => {
    const email = 'mreis329mreis10@gmail.com';
    const assunto = 'Contato via cartão de visita';
    const corpo = 'Olá Murilo, tudo bem?\n\nGostaria de falar sobre...';
    const url = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

    try {
      const can = await Linking.canOpenURL(url);
      if (!can) {
        Alert.alert('Ops', 'Nenhum app de e-mail disponível.');
        return;
      }
      await Linking.openURL(url);
    } catch {
      Alert.alert('Erro', 'Não foi possível abrir o e-mail.');
    }
  };

  const abrirLinkedin = async () => {
    const appUrl = 'linkedin://in/murilo-reis-1253b8272';
    const webUrl = 'https://www.linkedin.com/in/murilo-reis-1253b8272';

    try {
      const canApp = await Linking.canOpenURL(appUrl);
      await Linking.openURL(canApp ? appUrl : webUrl);
    } catch {
      Alert.alert('Erro', 'Não foi possível abrir o LinkedIn.');
    }
  };

  return (
    <ImageBackground
      source={require('../assets/fundo.jpg')} // Coloque aqui sua imagem de fundo
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' }}
      resizeMode="cover"
    >
      <View style={Estilos.cartao}>
        {/* Cabeçalho */}
        <View style={Estilos.secaoPrincipal}>
          <View style={Estilos.avatarContainer}>
            <Image
              source={require('../assets/murilo.jpg')}
              style={Estilos.avatarFoto}
              resizeMode="cover"
            />
          </View>
          <View style={Estilos.infoContainer}>
            <Text style={Estilos.nome}>Murilo Reis</Text>
            <Text style={Estilos.cargo}>Analista e Desenvolvedor de Sistemas</Text>
          </View>
        </View>

        {/* Botões de contato */}
        <View style={Estilos.secaoContato}>
          <Pressable
            onPress={enviarEmail}
            style={({ pressed }) => [
              Estilos.botao,
              { backgroundColor: '#d93025' },
              pressed && { opacity: 0.8 },
            ]}
            android_ripple={{ color: '#fff' }}
          >
            <MaterialIcons name="email" size={18} color="#fff" style={{ marginRight: 6 }} />
            <Text style={Estilos.botaoTexto}>Email</Text>
          </Pressable>

          <Pressable
            onPress={abrirLinkedin}
            style={({ pressed }) => [
              Estilos.botao,
              { backgroundColor: '#0a66c2' },
              pressed && { opacity: 0.8 },
            ]}
            android_ripple={{ color: '#fff' }}
          >
            <AntDesign name="linkedin-square" size={18} color="#fff" style={{ marginRight: 6 }} />
            <Text style={Estilos.botaoTexto}>LinkedIn</Text>
          </Pressable>
        </View>

        {/* Resumo */}
        <Text style={Estilos.resumo}>
          Estudante de Analise e Desenvolvimento de Sistemas com interesse
            especial em cibersegurança.
        </Text>
      </View>
    </ImageBackground>
  );
}
