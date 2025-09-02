import { ImageBackground } from "react-native";

const Estilos = {
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartao: {
    width: '90%',
    maxWidth: 400,
    padding: 20,
    borderRadius: 15,
    backgroundColor: '#0b2333ff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  secaoPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarFoto: {
  width: '100%',
  height: '100%',
  borderRadius: 40, // mesma borda que o container
  },
  infoContainer: {
    flex: 1,
    marginLeft: 20,
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffffff',
  },
  cargo: {
    fontSize: 16,
    color: '#f0f0f0ff',
  },
  secaoContato: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  botao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
  },
  botaoTexto: {
    fontSize: 14,
    color: '#f0f0f0ff',
    fontWeight: '600',
  },
  resumo: {
    marginTop: 15,
    fontSize: 14,
    lineHeight: 20,
    color: '#f0f0f0ff',
  },
};

export default Estilos;
