# ProjetoWeb--Oradores-do-WebSummit

# Manipulação do DOM, Arrays e Filtros – JavaScript

## 📌 Sobre o Projeto

Este projeto foi desenvolvido no âmbito da disciplina de **REDES – M5: Desenvolvimento de Páginas Web Dinâmicas**, do curso Técnico de Gestão e Programação de Sistemas Informáticos.

O objetivo é aplicar conceitos fundamentais de JavaScript, nomeadamente a manipulação do DOM, utilização de arrays e objetos, métodos de percorrer e filtrar dados, eventos e criação dinâmica de conteúdos HTML.

O projeto utiliza como exemplo uma listagem de oradores fictícios do **Web Summit**, permitindo pesquisar e filtrar os oradores em tempo real.

## 🎯 Objetivos

- Compreender a utilização de arrays e objetos em JavaScript.
- Percorrer arrays utilizando `for`, `for...of` e `forEach()`.
- Aplicar os métodos `map()` e `filter()`.
- Manipular dinamicamente o DOM.
- Criar elementos HTML através de JavaScript.
- Implementar pesquisa e filtros em tempo real.
- Trabalhar com eventos como `input`, `change` e `click`.
- Desenvolver uma interface responsiva.

## 📝 Exercícios Desenvolvidos

### Exercício 1 – Arrays e Métodos

- Criar um array com pelo menos seis oradores fictícios.
- Distribuir os oradores por três áreas temáticas.
- Apresentar os nomes através do método `forEach()`.
- Criar um array de empresas utilizando `map()`.
- Filtrar os oradores da área de Inteligência Artificial com `filter()`.

### Exercício 2 – Cartões Dinâmicos

- Criar uma função que recebe um array de oradores.
- Gerar cartões HTML dinamicamente.
- Apresentar o nome, empresa e área temática de cada orador.
- Utilizar `createElement()`, `textContent`, `append()` e `classList`.
- Evitar a duplicação de cartões quando a função é executada novamente.

### Exercício 3 – Pesquisa e Filtros

- Implementar um campo de pesquisa por nome.
- Criar um seletor de áreas temáticas.
- Permitir combinar a pesquisa com os filtros.
- Ignorar diferenças entre letras maiúsculas e minúsculas.
- Apresentar o número de resultados encontrados.
- Mostrar uma mensagem quando não existem resultados.
- Adicionar um botão para limpar os filtros.

### Exercício 4 – Desafio de Autonomia

- Gerar automaticamente as opções do seletor a partir dos dados.
- Utilizar `map()` e `Set` para obter temas únicos.
- Manter a opção "Todas as áreas".
- Como extensão, permitir pesquisar também pela empresa e ignorar acentos.

## 🛠️ Tecnologias Utilizadas

- **HTML5** – Estrutura da página.
- **CSS3** – Estilização e apresentação responsiva.
- **JavaScript** – Lógica, manipulação do DOM, arrays e filtros.
- **GitHub** – Armazenamento e publicação do projeto.


## 🚀 Como Executar o Projeto

1. Clonar ou descarregar este repositório.
2. Abrir a pasta do projeto.
3. Abrir o ficheiro `oradores.html` num navegador.
4. Utilizar o campo de pesquisa e o seletor de áreas para testar as funcionalidades.

Também é possível executar o projeto através da extensão **Live Server** do Visual Studio Code.

## 🧪 Testes Realizados

Com os quatro oradores da demonstração inicial, devem ser obtidos os seguintes resultados:

| Pesquisa | Área temática | Resultados |
|---|---|---:|
| Vazia | Todas | 4 |
| ANA | Todas | 1 |
| Vazia | IA | 2 |
| ana | Web | 0 |
| xyz | Todas | 0 |
| Limpar filtros | Todas | 4 |

Foram também considerados os seguintes aspetos:

- Navegação através do teclado.
- Adaptação a ecrãs de diferentes dimensões.
- Ausência de erros na consola.
- Ausência de cartões duplicados.

## 👨‍💻 Autor

Projeto realizado no âmbito da disciplina de **REDES – M5: Desenvolvimento de Páginas Web Dinâmicas**.

