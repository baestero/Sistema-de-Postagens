# Sistema de Postagens - Backend (Frontend em desenvolvimento)

Backend em **Node.js**, **Express** e **Sequelize**, permitindo criar, listar e deletar postagens (notas).

---

## 🚀 Tecnologias usadas

- Node.js
- Express
- Sequelize
- MySQL (ou outro banco suportado pelo Sequelize)
- dotenv (para variáveis de ambiente)

---

## 📁 Estrutura do projeto

```
/backend
│
├─ models/
│   └─ Post.js          # Modelo de postagens
├─ routes/
│   └─ postRoutes.js    # Rotas de posts
├─ db.js                # Configuração do Sequelize
├─ index.js             # Arquivo principal do servidor
├─ package.json
└─ .env                 # Variáveis de ambiente (não subir no GitHub)
```

---

## ⚙️ Configuração do ambiente

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/sistema-postagens-backend.git
cd backend
```

2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo `.env` na raiz do projeto:

```env
PORT=3000
DB_NAME=postagens
DB_USER=root
DB_PASS=senha123
DB_HOST=localhost
DB_DIALECT=mysql
```

> Lembre-se: **não subir o `.env` para o GitHub**.

4. Certifique-se de que o banco de dados exista ou ajuste as credenciais.

---

## 🔗 Rotas disponíveis

### **Criar uma postagem**

- **URL:** `POST /api/posts`
- **Body (JSON):**

```json
{
  "titulo": "Título da nota",
  "conteudo": "Conteúdo da nota"
}
```

- **Retorno:** JSON com a postagem criada

---

### **Listar todas as postagens**

- **URL:** `GET /api/posts`
- **Retorno:** Array de objetos com todas as postagens

---

### **Deletar uma postagem**

- **URL:** `DELETE /api/posts/:id`
- **Parâmetros:** `id` → ID da postagem
- **Retorno:** JSON confirmando exclusão

---

## ⚡ Como rodar

```bash
# Iniciar o backend
node index.js
```

ou, se usar nodemon:

```bash
npx nodemon index.js
```

- Acesse a API em: `http://localhost:3000`

---

## 🔒 Variáveis de ambiente

- `PORT` → porta do servidor
- `DB_NAME` → nome do banco de dados
- `DB_USER` → usuário do banco
- `DB_PASS` → senha do banco
- `DB_HOST` → host do banco
- `DB_DIALECT` → tipo de banco (`mysql`, `postgres`, etc.)

---
