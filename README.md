# ✂️ Hair Day

Aplicação web para agendamento de atendimentos em uma barbearia/salão. Permite escolher uma data, selecionar um horário disponível, informar o nome do cliente e acompanhar os agendamentos do dia, separados por período (manhã, tarde e noite).

Projeto desenvolvido durante a formação da [Rocketseat](https://www.rocketseat.com.br/), construído do zero para praticar JavaScript moderno, manipulação do DOM, consumo de API e configuração de bundler.

## Preview

**Selecionando data e horário para um novo agendamento**

![Tela de agendamento com o horário das 21:00 selecionado](src/assets/I.png)

**Agendamento criado e listado no período da noite**

![Agendamento de Henrique Magno às 21:00 exibido no período da noite](src/assets/II.png)

## Funcionalidades

- Selecionar a data do atendimento (datas passadas são bloqueadas)
- Ver os horários disponíveis e indisponíveis do dia, organizados por período
- Bloquear automaticamente horários que já passaram ou que já estão ocupados
- Criar um novo agendamento informando o nome do cliente
- Listar os agendamentos do dia selecionado em manhã, tarde e noite
- Cancelar um agendamento clicando no ícone de **X**

## Tecnologias

- **HTML** e **CSS3**
- **JavaScript** 
- **[Webpack](https://webpack.js.org/)** + **Webpack Dev Server**: bundle e servidor de desenvolvimento
- **[Babel](https://babeljs.io/)**: compatibilidade do JavaScript com navegadores mais antigos
- **[Day.js](https://day.js.org/)**: manipulação e formatação de datas
- **[JSON Server](https://github.com/typicode/json-server)**: API REST fake para persistir os agendamentos

## Estrutura do projeto

```
hair-day/
├── index.html
├── server.json            # "banco de dados" usado pelo JSON Server
├── webpack.config.js
└── src/
    ├── main.js            # ponto de entrada da aplicação
    ├── assets/            # ícones (SVG) e screenshots do README
    ├── libs/              # configuração do Day.js
    ├── styles/            # arquivos CSS
    ├── utils/             # horários de funcionamento
    ├── services/          # comunicação com a API (buscar, criar, cancelar)
    └── modules/
        ├── form/          # data, horários e envio do formulário
        └── schedules/     # carregar, exibir e cancelar agendamentos
```

## ⚙️ Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior)

### Passo a passo

```bash

git clone https://github.com/HenriqueMagno/hair-day.git

cd hair-day

npm install
```

Em um terminal, inicie a API (porta **3333**):

```bash
npm run server
```

Em outro terminal, inicie a aplicação (porta **3000**):

```bash
npm run dev
```

O navegador abre automaticamente em `http://localhost:3000`.

### Build de produção

```bash
npm run build
```

Os arquivos gerados ficam na pasta `dist/`.

## Endpoints da API

| Método   | Rota             | Descrição                    |
| -------- | ---------------- | ---------------------------- |
| `GET`    | `/schedules`     | Lista todos os agendamentos  |
| `POST`   | `/schedules`     | Cria um novo agendamento     |
| `DELETE` | `/schedules/:id` | Cancela um agendamento       |

## Aprendizados

- Organização do código em módulos (`modules`, `services`, `utils`)
- Consumo de API com `fetch` e `async/await`
- Criação e manipulação de elementos do DOM dinamicamente
- Delegação de eventos (ex.: cancelamento pelo ícone de cada item da lista)
- Configuração do Webpack com loaders (CSS e Babel) e plugins (HTML e cópia de assets)
- Trabalho com datas usando Day.js

## 👨Autor

Feito por **Henrique Magno** durante a formação da Rocketseat.

[![GitHub](https://img.shields.io/badge/GitHub-HenriqueMagno-181717?logo=github)](https://github.com/HenriqueMagno)
