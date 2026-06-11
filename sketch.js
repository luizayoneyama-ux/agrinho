function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
let gatoX = 300;
let gatoY = 200;
let anguloCauda = 0;
let mensagem = "";
let tempoMensagem = 0;
let jogoComecou = false; // flag para começar o jogo
let gatoParado = false; // flag para parar o gato quando pega o mouse

function setup() {
  createCanvas(800, 600);
  textSize(24);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(135, 206, 235);

  if (!jogoComecou) {
    mostrarInstrucoes();
  } else {
    // Grama
    fill(80, 180, 80);
    rect(0, 500, width, 100);

    if (!gatoParado) {
      // Limites para o gato não sair da tela
      let gatoLargura = 120;
      let gatoAltura = 100;

      let alvoX = constrain(mouseX, gatoLargura / 2, width - gatoLargura / 2);
      let alvoY = constrain(mouseY, gatoAltura / 2, height - gatoAltura / 2);

      // Movimento suave em direção ao mouse
      gatoX = lerp(gatoX, alvoX, 0.03);
      gatoY = lerp(gatoY, alvoY, 0.03);

      // Detecta se o gato "pegou" o mouse
      let distancia = dist(gatoX, gatoY, mouseX, mouseY);
      if (distancia < 30 && frameCount > tempoMensagem + 60) {
        mensagem = "Peguei você!";
        tempoMensagem = frameCount;
        gatoParado = true; // para o gato
      }
    }

    // Mostra a mensagem
    if (frameCount < tempoMensagem + 120) {
      fill(0);
      text(mensagem, width / 2, 50);
    }

    desenharGato(gatoX, gatoY);
    anguloCauda += 0.1;
  }
}

// Função para mostrar instruções
function mostrarInstrucoes() {
  fill(0);
  textSize(32);
  text("Instruções do Jogo", width / 2, height / 2 - 100);
  textSize(24);
  text("Use o mouse para se mover na tela.", width / 2, height / 2 - 50);
  text("Tente fugir do gato!", width / 2, height / 2 - 20);
  text("Clique para começar o jogo.", width / 2, height / 2 + 30);
}

// Começar o jogo ao clicar
function mousePressed() {
  if (!jogoComecou) {
    jogoComecou = true;
  }
}

// Função para desenhar o gato
function desenharGato(x, y) {
  // Corpo
  fill(255, 170, 50);
  ellipse(x, y, 120, 70);

  // Cabeça
  ellipse(x + 60, y - 25, 70, 70);

  // Orelhas
  triangle(x + 35, y - 50, x + 50, y - 90, x + 65, y - 50);
  triangle(x + 75, y - 50, x + 90, y - 90, x + 105, y - 50);

  // Olhos seguindo o mouse
  fill(255);
  ellipse(x + 50, y - 30, 15);
  ellipse(x + 75, y - 30, 15);

  fill(0);
  let olhoX = map(mouseX, 0, width, -3, 3);
  let olhoY = map(mouseY, 0, height, -3, 3);
  ellipse(x + 50 + olhoX, y - 30 + olhoY, 6);
  ellipse(x + 75 + olhoX, y - 30 + olhoY, 6);

  // Nariz
  fill(255, 100, 120);
  triangle(x + 62, y - 15, x + 57, y - 5, x + 67, y - 5);

  // Bigodes
  stroke(0);
  line(x + 45, y - 10, x + 15, y - 15);
  line(x + 45, y - 5, x + 15, y - 5);
  line(x + 80, y - 10, x + 110, y - 15);
  line(x + 80, y - 5, x + 110, y - 5);
  noStroke();

  // Patas
  fill(255, 170, 50);
  rect(x - 40, y + 20, 15, 40, 5);
  rect(x - 10, y + 20, 15, 40, 5);
  rect(x + 20, y + 20, 15, 40, 5);
  rect(x + 50, y + 20, 15, 40, 5);

  // Cauda animada
  push();
  translate(x - 60, y - 10);
  rotate(sin(anguloCauda) * 0.5);
  stroke(255, 170, 50);
  strokeWeight(12);
  line(0, 0, -50, -30);
  pop();
}