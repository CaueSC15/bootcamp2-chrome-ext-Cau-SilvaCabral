# Leitor Focado - Extensão para Google Chrome (Manifest V3)

![Versão](https://img.shields.io/badge/version-1.0.0-blue)
![Licença](https://img.shields.io/badge/license-MIT-green)

Uma extensão simples que ajuda a melhorar o foco durante a leitura de artigos e textos longos. Ao ativar o "Modo Foco", os parágrafos são destacados com um efeito de holofote quando o mouse passa sobre eles, escurecendo o resto da página.

Este projeto foi desenvolvido como parte do Bootcamp II, com foco em boas práticas de desenvolvimento de extensões para Chrome usando Manifest V3.

## 🚀 Funcionalidades

* **Modo Foco:** Ativa/desativa com um simples clique no popup.
* **Destaque dinâmico:** Parágrafos são realçados ao passar o mouse.
* **Interface Limpa:** Popup minimalista para controle da extensão.
* **Leve e Rápida:** Sem dependências externas, focada em performance.

## 🔧 Instalação Manual

Como a extensão não está na Chrome Web Store, você pode instalá-la localmente no modo desenvolvedor:

1.  Faça o download da última versão na [página de Releases](https://github.com/CaueSC15/bootcamp2-chrome-ext-Cau-SilvaCabral) e descompacte o arquivo `.zip`.
2.  Abra o Google Chrome e acesse `chrome://extensions`.
3.  Ative o **"Modo do desenvolvedor"** (Developer mode) no canto superior direito.
4.  Clique em **"Carregar sem pacote"** (Load unpacked).
5.  Selecione a pasta que você descompactou.
6.  Pronto! O ícone do Leitor Focado aparecerá na sua barra de ferramentas.

## 🛠️ Estrutura do Projeto

O projeto segue a estrutura recomendada para extensões Manifest V3, separando as responsabilidades: