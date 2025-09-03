// let backgroundImg;
// let bowImg, glassesImg;

// let bowX = 400, bowY = 300;
// let glassesX = 200, glassesY = 100;

// let draggingBow=false;
// let draggingGlasses=false;
// let offsetX, offsetY;

// function preload() {
//   bowImg = loadImage("bow.png");
//   backgroundImg = loadImage("catbc.jpg");
//   glassesImg=loadImage("glasses.png");
// }


// function setup() {
//   createCanvas(windowWidth,windowHeight);
//   bowX = 400;
//   bowY = 300;
//   glassesX=200;
//   glassesY=100;

//   bow.drag=10;
// }

// function draw(){
//     background(backgroundImg);
//     image(bowImg,bowX,bowY);
//     image(glassesImg,glassesX,glassesY);

//   if (draggingBow) {
//     bowX = mouseX + offsetX;
//     bowY = mouseY + offsetY;
//   }
//   if (draggingGlasses) {
//     glassesX = mouseX + offsetX;
//     glassesY = mouseY + offsetY;
//   }
// }

function makeDraggable(el){
    let offsetX,offsetY,dragging=false;

    el.addEventListener("mousedown",e=>{
        dragging=true;
        offsetX=e.clientX-el.offsetLeft;
        offsetY=e.clientY-el.offsetTop;
        el.style.cursor="grabbing";
    });

    document.addEventListener("mousemove",e=>{
        if(dragging){
            el.style.left=(e.clientX-offsetX)+"px";
            el.style.top=(e.clientY-offsetY)+"px";
        }
    });

    document.addEventListener("mouseup",()=>{
        dragging=false;
        el.style.cursor="grab";
    });
}

makeDraggable(document.getElementById("bow"));
makeDraggable(document.getElementById("glasses"));
makeDraggable(document.getElementById("specs"));
makeDraggable(document.getElementById("moustache"));
makeDraggable(document.getElementById("jb"));
makeDraggable(document.getElementById("butterfly"));
makeDraggable(document.getElementById("devil"));
makeDraggable(document.getElementById("balloons"));
makeDraggable(document.getElementById("blush"));
makeDraggable(document.getElementById("kuromi"));
makeDraggable(document.getElementById("wand"));
makeDraggable(document.getElementById("leaf"));
makeDraggable(document.getElementById("mirror"));
makeDraggable(document.getElementById("pinkbow"));
makeDraggable(document.getElementById("tie"));


