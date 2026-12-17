# Calculadora

Uma calculadora de quatro operações feita com HTML, CSS e JavaScript puro, sem frameworks nem bibliotecas.

![Prévia da calculadora](preview.png)

## Como funciona

Digite um número em **A** e outro em **B** e escolha a operação. O visor mostra a conta feita e o resultado.

| Tecla | Operação      | Cor     |
| :---: | ------------- | ------- |
|  `+`  | Soma          | Amarelo |
|  `−`  | Subtração     | Laranja |
|  `×`  | Multiplicação | Lilás   |
|  `÷`  | Divisão       | Menta   |

## Destaques

- **Visor que muda de cor:** ele assume a cor da operação usada e mostra o sinal dela em tamanho grande ao fundo, com uma animação de giro.
- **Teclas com cara de tecla:** elas afundam ao clicar, e a última operação usada fica pressionada.
- **Luzes indicadoras:** quatro pontinhos no topo acendem conforme a operação.
- **Resultado no formato brasileiro:** vírgula decimal e ponto de milhar (`2.048 ÷ 16 = 128`).
- **Tratamento de erros:** uma mensagem avisa quando falta um número ou quando alguém tenta dividir por zero, e o visor treme.
- **Atalho:** apertar Enter em qualquer campo repete a última operação.
- **Responsiva:** em telas pequenas o layout fica em uma coluna.
- **Acessível:** os botões têm rótulos para leitores de tela, o resultado é anunciado quando muda e as animações são desligadas para quem prefere menos movimento.

## Tecnologias

- **HTML5:** estrutura semântica com `output`, `label` e atributos ARIA.
- **CSS3:** variáveis CSS, Grid, pseudoelementos, animações com `@keyframes` e a fonte variável [Archivo](https://fonts.google.com/specimen/Archivo).
- **JavaScript:** manipulação do DOM, eventos de teclado e `toLocaleString` para formatar os números.

## Como rodar

1. Clone o repositório:

   ```bash
   git clone https://github.com/Arthurssx/Calculadora.git
   ```

2. Abra o arquivo `index.html` no navegador.

Não é preciso instalar nada.

## Estrutura

```
Calculadora/
├── index.html      # estrutura da página
├── style.css       # visual, cores e animações
└── interacao.js    # lógica das operações
```

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).
