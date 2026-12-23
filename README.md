# TaskFlow

Gerenciador de tarefas de produção e manutenção para uma fábrica. Operadores e técnicos veem as tarefas do seu setor, e
o administrador acompanha tudo num painel.

[![CI](https://github.com/MDProgramado/testflow-app/actions/workflows/ci.yml/badge.svg)](https://github.com/MDProgramado/testflow-app/actions/workflows/ci.yml)
![GitHub last commit](https://img.shields.io/github/last-commit/MDProgramado/testflow-app)

> **Projeto de curso.** Foi o Trabalho de Conclusão de Curso do programa Ford Enter. Os depoimentos, clientes,
> percentuais e planos da página inicial são **fictícios**, só para compor a página de apresentação.

### [Demonstração ao vivo](https://testflow-app-seven.vercel.app/)

A página inicial é aberta. As telas de tarefas e o dashboard pedem login; para um usuário de teste, fale comigo pelo
GitHub.

---

## O problema

Numa linha de produção, as tarefas do dia e as de manutenção se perdem em papel e mensagens. Fica difícil saber o que
está pendente, quem é o responsável e o que já atrasou.

## O que o sistema faz

- **Tarefas** com título, descrição, status (Pendente, Em andamento, Concluída), responsável, prioridade e prazo.
- **Acesso por papel e setor:**
  - o **admin** vê e cria tarefas de todos os setores e cadastra usuários;
  - o **editor** só vê e cria tarefas do próprio setor.
- **Notificações** de tarefas com prazo vencendo.
- **Dashboard** com gráficos (Chart.js) por status e por setor.
- **Relatório em PDF** das tarefas (jsPDF).

## Decisões e trade-offs

| Decisão | Por quê | Custo |
|---|---|---|
| Firebase (Auth + Firestore) no lugar de um back-end próprio | Login e banco prontos, sem servidor para manter num projeto de curso | A regra de acesso precisa estar nas regras do Firestore, não só nas telas |
| Componentes standalone do Angular 19, sem NgModules | É o caminho atual do Angular; menos código de configuração | Exigiu entender melhor a injeção de dependências e o roteamento |
| Papel e setor guardados em `users/{uid}` | Simples de ler nas telas e nos guards | Os guards do Angular só escondem telas; quem protege os dados são as regras do Firestore |

No começo o projeto usava uma API mock com json-server. Depois os serviços passaram a usar o Firebase, e a API mock saiu.

## Testes

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

São 27 testes unitários (Karma + Jasmine), rodados na CI a cada PR junto com o build. Os testes usam um projeto
Firebase falso (`src/testing/firebase-testing.ts`) e não acessam o projeto real.

## Como rodar

Pré-requisito: Node.js 20 ou mais novo.

```bash
git clone https://github.com/MDProgramado/testflow-app.git
cd testflow-app
npm install
npm start
```

Acesse `http://localhost:4200`.

## Capturas de tela

### Página inicial
![Página inicial](./sreenshort/print-homePage.png)

### Login
![Login](./sreenshort/print-loginPage.png)

### Tarefas
![Tarefas](./sreenshort/print-taskPage.png)

### Dashboard
![Dashboard](./sreenshort/print-dashboard.png)

## Tecnologias

- Angular 19 (componentes standalone) e TypeScript
- Firebase Authentication e Cloud Firestore (`@angular/fire`)
- Bootstrap 5.3 e Bootstrap Icons
- Chart.js, jsPDF, ngx-toastr e SweetAlert2
- Karma e Jasmine nos testes

## Estrutura de pastas (resumo)

```
src/
├── app/
│   ├── components/   # cabeçalho, notificações, lista, detalhe e formulário de tarefa, controle de usuários
│   ├── pages/        # página inicial, login, dashboard, LGPD
│   ├── Services/     # tarefas, usuários, login, notificações, relatório
│   ├── guards/       # login, admin e permissão por setor
│   ├── interfaces/
│   └── app.routes.ts
├── environments/     # configuração pública do Firebase
└── testing/          # Firebase falso para os testes
```

## Autor

**Maicon Douglas Alves De Oliveira**
Estudante de engenharia da computação pela UFBA
[GitHub - @MDProgramado](https://github.com/MDProgramado/)
