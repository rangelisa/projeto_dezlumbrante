## 📱 Sobre o Projeto

**Dezlumbrante** é um aplicativo mobile completo de e-commerce de maquiagem, desenvolvido com React Native e Expo. O app possui dois perfis de usuário (Admin e Cliente), com funcionalidades específicas para cada um, além de sincronização de dados com um backend RESTful.

---

## 🎯 Funcionalidades

### 👑 Admin
- ✅ CRUD completo de produtos (Criar, Ler, Atualizar, Deletar)
- ✅ Gerenciamento de categorias
- ✅ Visualização de todos os produtos cadastrados
- ✅ Interface exclusiva para administrador

### 👤 Cliente
- ✅ Visualização de catálogo de produtos
- ✅ Adicionar/remover produtos do carrinho
- ✅ Favoritar produtos ❤️
- ✅ Finalizar pedido

### 🔧 Gerais
- ✅ Autenticação com JWT
- ✅ Sincronização com backend RESTful
- ✅ Integração com Makeup API (produtos externos)
- ✅ Banco de dados local SQLite (offline-first)
- ✅ Cache de dados para modo offline

---

## 🚀 Instalação e Execução

### 📋 Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Expo Go (no celular) ou emulador Android/iOS
- Git
- **Celular e computador na mesma rede Wi-Fi** (para desenvolvimento)

### 📦 1. Clone o repositório
git clone https://github.com/rangelisa/projeto_mobile.git
cd projeto_mobile

2. Instale as dependências do frontend
npm install

📦 3. Instale as dependências do backend
cd backend
npm install
cd ..

🌐 4. Configure o IP do backend (⚠️ IMPORTANTE!)
Por que é necessário? O aplicativo no seu celular precisa saber onde está rodando o backend. Como você está desenvolvendo, o backend roda no seu computador e o celular se conecta via rede Wi-Fi.

Passo a passo:
4.1 Descubra o IP do seu computador
Windows:
ipconfig
Procure por IPv4 na seção da sua rede Wi-Fi (ex: 192.168.0.10)

4.2 Configure o IP no arquivo do app
Abra o arquivo: src/services/apiService.js

Localize esta linha (aproximadamente linha 8):
const SEU_BACKEND_URL = 'http://192.168.0.10:3000/api';

Substitua pelo IP do seu computador:
const SEU_BACKEND_URL = 'http://SEU_IP_AQUI:3000/api';

Exemplo:
const SEU_BACKEND_URL = 'http://192.168.0.25:3000/api';

⚠️ Importante:

O IP pode mudar se você reiniciar o roteador ou reconectar à rede
Mantenha o celular e o computador na mesma rede Wi-Fi
O backend precisa estar rodando antes de iniciar o app

▶️ 5. Execute o backend
Em um terminal, dentro da pasta backend:
npm run dev
Você verá:
🚀 Servidor rodando na porta 3000
📁 Banco de dados inicializado em ./database.sqlite
Deixe este terminal rodando em segundo plano

▶️ 6. Execute o aplicativo
Em outro terminal, na pasta raiz do projeto:
npx expo start --host lan --clear
--host lan permite que o celular se conecte via rede local

--clear limpa o cache do Metro bundler

📱 7. Acesse o aplicativo
Método	Como fazer
Expo Go (celular)	Escaneie o QR Code com o app Expo Go
Emulador Android	Pressione a no terminal
Emulador iOS	Pressione i no terminal

🔐 Credenciais de Acesso
Perfil	Email	Senha
👑 Admin	admin@dezlumbrante.com	admin123
👤 Cliente	Cadastre-se no app	A sua escolha
📱 Telas do Aplicativo

👑 Admin
Tela	Descrição
Login	Autenticação de usuários
Admin Home	Lista de produtos com botões de editar/deletar
Produto Form	Formulário para criar/editar produtos

👤 Cliente
Tela	Descrição
Login	Autenticação de usuários
Cadastro	Criação de nova conta
Cliente Home	Catálogo de produtos disponíveis
Produto Detail	Detalhes do produto selecionado
Carrinho	Itens adicionados ao carrinho
Favoritos	Produtos favoritados pelo cliente

🗄️ Endpoints da API
Método	Endpoint	Descrição
POST	/api/auth/cadastrar	Cadastro de usuário
POST	/api/auth/login	Login de usuário
GET	/api/auth/validar	Validar token JWT
POST	/api/auth/logout	Logout
GET	/api/produtos	Listar produtos
POST	/api/produtos	Criar produto (admin)
PUT	/api/produtos/:id	Atualizar produto (admin)
DELETE	/api/produtos/:id	Deletar produto (admin)
GET	/api/categorias	Listar categorias
POST	/api/sync/full	Sincronização de dados
GET	/api/sync/all-data	Buscar todos dados

🔄 Sincronização de Dados
O app implementa sincronização bidirecional:
App → Backend    → Envia produtos criados/atualizados localmente
Backend → App    → Recebe produtos do servidor
Makeup API → App → Importa produtos de API externa

🛠️ Scripts Disponíveis
Frontend (pasta raiz)
npm start          # Inicia o Expo
npm run android    # Roda no Android
npm run ios        # Roda no iOS
npm run web        # Roda na web

Backend (pasta backend)
npm run dev        # Roda com nodemon (hot reload)
npm start          # Roda normalmente
🐛 Troubleshooting - Problemas Comuns
❌ "Não foi possível conectar ao servidor"

Causa: IP incorreto ou celular desconectado da mesma rede
Solução:
Verifique se celular e computador estão na mesma Wi-Fi
Confirme o IP do computador com ipconfig ou ifconfig
Atualize o IP no apiService.js
Reinicie o backend e o app

❌ "Token inválido" ou "Não autorizado"
Solução:
Faça logout e login novamente
Limpe os dados do app: npx expo start --clear

❌ Expo não reconhece o comando
Solução:
npx expo start --host lan --clear
ou
npm start -- --host lan --clear

📊 Geração de Dados em JSON (Para Análise de Dados)
Com o objetivo de atender aos requisitos da disciplina de Análise de Dados e Estatística, o sistema disponibiliza os dados em formato JSON com base direta nos retornos reais da API.
```bash
📦 Produtos (GET /api/produtos)
json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nome": "Base Líquida Matte",
      "categoria": "Pele",
      "preco": 59.9,
      "descricao": "Alta cobertura e longa duração",
      "imagem": null,
      "quantidade": 20,
      "created_at": "2026-04-30 10:00:00",
      "updated_at": "2026-04-30 10:00:00"
    }
  ],
  "total": 1
}
🗂️ Categorias (GET /api/categorias)
json
[
  {
    "id": 1,
    "nome": "Boca",
    "descricao": "Produtos para os lábios",
    "cor": "#E91E8C",
    "icone": "💄",
    "created_at": "2026-04-30 10:00:00"
  }
]
📈 Uso para Dashboard
Os dados acima refletem exatamente o retorno da API e podem ser utilizados diretamente para:
Análise de produtos por categoria
Controle de estoque (quantidade)
Volume de produtos cadastrados
Integração com dashboards (Power BI, Excel ou gráficos no app)

🏗️ Arquitetura do Projeto
text
dezlumbrante/
├── backend/                    # Backend Node.js + SQLite
│   ├── controllers/           # Controladores da API
│   ├── routes/                # Rotas da API
│   ├── middleware/            # Middlewares (auth)
│   ├── database.js            # Configuração do banco
│   └── server.js              # Servidor Express
│
├── src/                       # Frontend React Native
│   ├── components/            # Componentes reutilizáveis
│   ├── context/               # Contextos (Auth, Carrinho, Favoritos)
│   ├── screens/               # Telas do aplicativo
│   └── services/              # Serviços (API, Database, Sync)
│
└── package.json               # Dependências do projeto
