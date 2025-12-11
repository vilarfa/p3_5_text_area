var textarea_main = document.getElementById("text_area_main");
var textarea = document.getElementById("text_area");
var textarea_h2 = document.getElementById("text_area_h2");
var fontRoboto;
function preload(){
  fontRoboto=loadFont("font/static/RobotoMono-Regular.ttf");

}
function setup() {
  var c=createCanvas(400, 400);
  c.parent("canvasWrapper");
}

function draw() {
    background("#ffcacaff");

  textFont(fontRoboto);
  textSize(20);
  //Estilo Header1
  noStroke(0);
  fill(0);
  textAlign(LEFT);
  text(textarea.value, 10, 30);

  //Estilo Main
  textAlign(RIGHT);
  stroke(0);
  strokeWeight(1);
  fill(255);
  text(textarea_main.value, 400, height /2);
  
  //Estilo Header2
  noStroke(0);
  textAlign(RIGHT);
  text(textarea_h2.value,400,300);
}
