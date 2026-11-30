# Tomagoshi ESP32

Robô de mesa inspirado em um tamagotchi, feito com ESP32, display TFT ST7735, dois botões e buzzer. O mascote mostra expressões e barras de energia, felicidade e saciedade; o usuário pode alimentá-lo, colocá-lo para dormir, curá-lo e jogar. O repositório reúne o firmware, modelos para impressão 3D, fotos e vídeos do protótipo.

Projeto desenvolvido na disciplina de Projeto de Extensão.

![Protótipos recentes do Tomagoshi](pics/tomagoshi_v5.jpg)

## Versões e arquivos

| Arquivo | Conteúdo |
| --- | --- |
| [v3_tomagoshi.ino](v1_tomagoshi_code/v3_tomagoshi/v3_tomagoshi.ino) | Firmware mais recente deste repositório, com os jogos Pulo, Nave e Carro. Use este sketch para compilar a versão atual. |
| [v2_tomagoshi.ino](v1_tomagoshi_code/v2_tomagoshi/v2_tomagoshi.ino) | Versão anterior do firmware. |
| [v1_tomagoshi.ino](v1_tomagoshi_code/v1_tomagoshi/v1_tomagoshi.ino) | Primeira versão do firmware. |
| [tomagoshi_3D_layout](tomagoshi_3D_layout) | Modelos 3D do corpo, tampa e acessórios. |
| [pics](pics) | Fotos e vídeos do circuito, da montagem e das versões físicas. |

A [apresentação web em React](web) reúne as fotografias, os vídeos e os detalhes do projeto em uma página responsiva. Consulte o [guia da página](web/README.md) para executá-la localmente.

As fotos identificadas como **v5** mostram uma revisão física do robô. O sketch atual continua identificado como **v3**; o número da foto e o número do firmware se referem a aspectos diferentes do projeto.

## O que a v3 faz

- Exibe o mascote com animações simples dos olhos e expressões de sono, tristeza, doença e alegria.
- Mostra energia (**EN**), felicidade (**FE**) e saciedade (**SA**). Os atributos diminuem com o tempo enquanto o robô está acordado.
- Oferece as ações **Alimentar**, **Jogar**, **Dormir/Acordar** e **Curar**.
- Recupera 2 pontos de energia a cada 5 segundos enquanto o robô dorme, até o limite de 100.
- Permite ajustar manualmente o relógio exibido na tela inicial. Antes do ajuste, a tela mostra `--:--`.
- Inclui três jogos com pontuação e recordes separados: **Pulo**, **Nave** e **Carro**. Iniciar um jogo custa 5 pontos de energia.
- Salva os atributos e os recordes na EEPROM. O estado também é salvo periodicamente.
- Usa o buzzer para dar retorno às ações e aos jogos.

O relógio é ajustado pelos botões e avança enquanto o ESP32 está ligado. Após desligar totalmente a alimentação, é necessário ajustar a hora novamente. O firmware não faz sincronização por Wi-Fi.

## Controles

| Tela | NAV | SEL |
| --- | --- | --- |
| Tela inicial | Soltar após um toque abre o menu | Pressionar abre o ajuste do relógio |
| Menu e escolha de jogo | Toque curto avança; segurar volta | Seleciona a opção |
| Ajuste do relógio | Toque curto soma 1; segurar soma 5 à hora ou aos minutos | Toque curto passa de hora para minutos e depois confirma; segurar cancela |
| Pulo | Pressionar faz o personagem pular | Pressionar pausa |
| Nave e Carro | Manter pressionado move para a esquerda | Manter pressionado move para a direita |
| Nave e Carro | Manter **NAV e SEL juntos** por cerca de 250 ms pausa o jogo | — |
| Pausa | Toque curto sai para o mascote | Pressionar continua |
| Fim de jogo | Toque curto volta ao mascote | Pressionar inicia outra partida |

Na **Nave**, os disparos são automáticos. No **Carro**, desvie dos obstáculos e colete moedas para aumentar a pontuação.

## Hardware e dependências

A v3 usa uma placa ESP32, um display TFT ST7735 de 128 × 160 pixels (girado em software para 160 × 128), dois botões conectados com `INPUT_PULLUP` e um buzzer. Consulte o [mapa do circuito](pics/tomagoshi_circuit_map_display.jpg) e as fotos de montagem antes de ligar os componentes.

| Sinal no sketch | GPIO |
| --- | ---: |
| `TFT_CS` | 5 |
| `TFT_DC` | 2 |
| `TFT_RST` | 4 |
| Botão NAV | 15 |
| Botão SEL | 33 |
| Buzzer | 32 |

Para compilar no Arduino IDE, instale o pacote de placas **ESP32** e as bibliotecas **Adafruit GFX Library** e **Adafruit ST7735 and ST7789 Library**. O sketch também usa `SPI`, `Wire` e `EEPROM` fornecidas pelo ambiente ESP32.

1. Abra [v3_tomagoshi.ino](v1_tomagoshi_code/v3_tomagoshi/v3_tomagoshi.ino) no Arduino IDE.
2. Selecione a placa ESP32 e a porta serial correspondentes ao seu hardware.
3. Compile e envie o sketch para a placa.
4. Confira as conexões do display, dos botões e do buzzer com o mapa do circuito.

## Modelos 3D

Os arquivos para impressão estão em [tomagoshi_3D_layout](tomagoshi_3D_layout):

- [Corpo v5 em STL](tomagoshi_3D_layout/Tomagoshi_Body_v5.stl) e [tampa v3 em STL](tomagoshi_3D_layout/Tomagoshi_cover_v3.stl).
- [Corpo v3 em 3MF](tomagoshi_3D_layout/v3.tomagoshiRobotBody.3mf) e [acessórios v3 em 3MF](tomagoshi_3D_layout/v3.tomagoshiRobotAssets.3mf).
- [Acessórios v1 em STL](tomagoshi_3D_layout/Assets_v1.stl).

## Fotos e vídeos

### Protótipos recentes

![Versões físicas recentes do Tomagoshi](pics/tomagoshi_v5_2.jpg)

- [Foto dos protótipos recentes](pics/tomagoshi_v5.jpg) e [outra vista dos protótipos](pics/tomagoshi_v5_2.jpg).
- [Comparação de carcaças](pics/tomagoshi_versions.jpg).
- [Suportes de pilhas usados no desenvolvimento](pics/tomagoshi_batteries.jpg).
- Vídeos recentes de funcionalidades: [parte 1](pics/tomagoshi_v5_funcs.mp4), [parte 2](pics/tomagoshi_v5_funcs2.mp4) e [parte 3](pics/tomagoshi_v5_funcs3.mp4).

### Montagem e registros anteriores

- [Mapa do display e das conexões](pics/tomagoshi_circuit_map_display.jpg) e [vídeo do circuito](pics/tomagoshi_circuit.mp4).
- [Foto do corpo v4](pics/tomagoshi_body_v4.jpg), [imagem da revisão v5](pics/v5.png) e [vídeo do modelo v3](pics/tomagoshi_V3.mp4).
- [Vídeo de teste anterior](pics/tomagoshi_test.mp4) e [outro registro em vídeo](pics/VID-20260616-WA0018.mp4).
- [Apresentação do projeto no Canva](https://www.canva.com/design/DAHOcaQGx0w/KYEWCjvO_eI0vH9hz0ybug/view?utm_content=DAHOcaQGx0w&utm_campaign=designshare&utm_medium=link&utm_source=viewer).
