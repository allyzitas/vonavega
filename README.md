# VôNavega

Site institucional da VôNavega, um projeto de inclusão digital voltado para
pessoas idosas. A página apresenta a proposta da equipe, os serviços oferecidos,
a análise SWOT dos integrantes e o trabalho desenvolvido para a demandante Ana
Nery Podologia.

## Visão geral

O site foi criado para comunicar, de forma simples e acolhedora, como a
VôNavega ajuda pessoas idosas a usar a tecnologia com mais autonomia e
segurança. Também apresenta o contexto da cliente atendida pelo projeto e as
soluções entregues para a clínica de podologia.

## Funcionalidades

- Navegação por seções da página;
- Menu responsivo para telas menores;
- Rolagem suave entre as seções;
- Apresentação da missão, visão e valores;
- Lista de serviços de inclusão digital;
- Perfil da equipe com análise SWOT expansível;
- Seção sobre a demandante Ana Nery Podologia;
- Galeria com imagens dos atendimentos e da clínica;
- Links para telefone, e-mail e Instagram;
- Formulário de contato com validação nativa do navegador e mensagem de confirmação.

## Tecnologias

- HTML5;
- CSS3;
- JavaScript puro;
- Fontes locais Atkinson Hyperlegible e Source Serif 4;
- Imagens locais em JPG, PNG e WebP.

## Estrutura do projeto

```text
.
├── index.html
├── README.md
├── .cpanel.yml
├── images/
│   ├── image.png
│   └── demandante/
│       ├── ana-nery.jpg
│       ├── atendimento-laser.jpg
│       ├── logo-ana-nery.png
│       ├── podogeriatria.jpg
│       └── procedimento.jpg
├── scripts/
│   └── script.js
└── styles/
	 ├── style.css
	 └── fonts/
```

## Como executar localmente

Como este é um projeto estático, não é necessário instalar dependências.

1. Clone o repositório:

	```bash
	git clone https://github.com/rafxxsz/-extananery.git
	```

2. Entre na pasta do projeto:

	```bash
	cd -extananery
	```

3. Abra o arquivo `index.html` no navegador.

Para uma experiência mais próxima de um ambiente de desenvolvimento, também é
possível usar a extensão **Live Server** no VS Code.

## Publicação

O projeto pode ser publicado em qualquer serviço que hospede arquivos
estáticos. O arquivo `.cpanel.yml` contém a configuração de publicação para
ambientes cPanel.

## Formulário de contato

Atualmente, o formulário não envia dados para um servidor. Ao ser enviado, o
JavaScript exibe uma mensagem de confirmação e limpa os campos preenchidos.
Para receber mensagens de verdade, será necessário conectar o formulário a uma
API, serviço de formulários ou backend.

## Equipe

- Rafael Santos;
- Alanis Ortolani;
- Guilherme Naidhig;
- Arthur Alves;
- Gabriel Queiroz;
- Guilherme Menezes.

## Repositório

[github.com/rafxxsz/-extananery](https://github.com/rafxxsz/-extananery)
