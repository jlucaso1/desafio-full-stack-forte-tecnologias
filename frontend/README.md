# Forte Asset Manager - Frontend

Interface web moderna para o sistema de gerenciamento de ativos da Forte Tecnologias, construída com **Angular** e **Material Design**.

## Tecnologias Utilizadas

- **Angular 20** - Framework web moderno
- **Angular Material** - Biblioteca de componentes UI
- **TypeScript** - Linguagem principal
- **SCSS** - Preprocessador CSS
- **RxJS** - Programação reativa
- **Standalone Components** - Arquitetura moderna do Angular

## Funcionalidades Implementadas

### Gestão de Empresas
- Listagem de empresas com cards visuais
- Criação de novas empresas via modal
- Validação de CNPJ (14 dígitos)
- Formatação automática de CNPJ

### Gestão de Funcionários
- Visualização de funcionários por empresa
- Criação de novos funcionários
- Validação de email e CPF únicos
- Formatação automática de CPF

### Gestão de Ativos (Funcionalidade Central)
- Interface com abas (Meus Ativos / Disponíveis)
- Associação visual de ativos
- Implementação da regra crítica: 1 notebook por funcionário
- Desassociação de ativos
- Ícones específicos por tipo de ativo
- Status visual dos ativos

## Design e UX

### Material Design
- Tema Magenta/Violet consistente
- Cards com hover effects
- Loading spinners
- Snackbars para feedback
- Chips para status e informações

### Responsividade
- Grid adaptativo para diferentes telas
- Layout mobile-friendly
- Componentes que se ajustam ao conteúdo

### Estados da Interface
- Estados de loading
- Estados vazios com ilustrações
- Mensagens de erro claras
- Confirmações de ações

## Arquitetura

### Estrutura de Pastas
```
src/app/
components/          # Componentes reutilizáveis
models/             # Interfaces TypeScript
pages/              # Páginas principais
services/           # Serviços para API
environments/       # Configurações
```
### Padrões Implementados
- **Standalone Components** - Arquitetura moderna
- **Reactive Forms** - Formulários reativos
- **Signal-based State** - Gerenciamento de estado moderno
- **Service Layer** - Separação de responsabilidades
- **Error Handling** - Tratamento consistente de erros

## Como Executar

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
