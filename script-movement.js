
window.onload = function () {
    const scale = Math.min(window.innerWidth / 1366, 1); // Adjust scale based on device screen size

    function createTropicalColors() {
    const baseHue = Math.floor(Math.random() * 250); // Between 40 (yellow) and 90 (green)
    let colors = [];

    for (let i = 0; i < 5; i++) {
        // Slightly adjust hue and generate color
        const hue = baseHue + Math.floor(Math.random() * 20) - 10; // Hue slight adjustment

        // High saturation and lightness for tropical feel
        const saturation = Math.floor(Math.random() * 20) + 60; // 50 to 70
        const lightness = Math.floor(Math.random() * 20) + 55; // 65 to 85

        colors.push(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
    }

    return colors;
    }

    let tropicalColors = createTropicalColors();

    // Get HSL values from the first color string
let [firstColorHue, firstColorSaturation, firstColorLightness] = tropicalColors[0].slice(4, -1).split(', ');

// Create the hue for the complementary color
const complementaryHue = (Number(firstColorHue) + 120) % 360;

// Build the HSL string for the complementary color with same saturation and lightness
const complementaryColor = `hsl(${complementaryHue}, ${firstColorSaturation}, ${firstColorLightness})`;

    let tropicalDivs = document.getElementsByClassName("tropical");
    for(let i = 0; i < tropicalDivs.length; i++) {
        tropicalDivs[i].style.backgroundColor = complementaryColor;
    }
    
    let body = document.body;
    body.style.backgroundColor = complementaryColor;

// lightness stuff
    function getContrastYIQ(hexcolor){
        hexcolor = hexcolor.replace("#", "");
        const r = parseInt(hexcolor.substr(0,2),16);
        const g = parseInt(hexcolor.substr(2,2),16);
        const b = parseInt(hexcolor.substr(4,2),16);
        const yiq = ((r*299)+(g*587)+(b*114))/1000;
        return (yiq >= 128) ? 'black' : 'white';
      }

      function hslToRgb(h, s, l){
        let r, g, b;
    
        if(s == 0){
            r = g = b = l; 
        }else{
            const hue2rgb = function hue2rgb(p, q, t){
                if(t < 0) t += 1;
                if(t > 1) t -= 1;
                if(t < 1/6) return p + (q - p) * 6 * t;
                if(t < 1/2) return q;
                if(t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            }
    
            var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            var p = 2 * l - q;
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
    
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }
    
    let hsl = complementaryColor;
    hsl = hsl.replace("hsl(", "").replace(")", "").replace("%", "").replace("%", "").split(", ");
    let h = parseInt(hsl[0]) / 360.0; // The hue is a number between 0 and 360. So, we divide it by 360.
    let s = parseInt(hsl[1]) / 100.0; // The saturation and lightness are percentage values. So, we divide them by 100.
    let l = parseInt(hsl[2]) / 100.0;
    const rgb = hslToRgb(h, s, l); //provide HSL values
    const hex = '#' + rgb.map(x => x.toString(16).padStart(2, '0')).join('');
    
    const textColor = getContrastYIQ(hex);
    document.body.style.color = textColor;
    let links = document.querySelectorAll("#links a");
    for (let i = 0; i < links.length; i++) {
      links[i].style.color = textColor;
    }
    let linksDiv = document.getElementById("links");
    linksDiv.style.borderColor = textColor;
    
    document.getElementById('reload-button').style.color = textColor;
    document.getElementById('reload-button').style.backgroundColor = complementaryColor;


//end lightness stuff



    createCanvasParticles('depth1', 'depth1shadow', 15000, 150, tropicalColors[0], 'rgba(0,0,0,.2)', 30, scale);
    createCanvasParticles('depth2', 'depth2shadow', 15000, 110, tropicalColors[1], 'rgba(0,0,0,.2)', 45, scale);
    createCanvasParticles('depth3', 'depth3shadow', 15000, 70, tropicalColors[2], 'rgba(0,0,0,.2)', 60, scale);

    function createCanvasParticles(canvasId, shadowCanvasId, circleAmount, circleWeight, color, shadowColor, radius, scale) {
        // Setup for drawing on both canvases
        let canvas = document.getElementById(canvasId),
            shadowCanvas = document.getElementById(shadowCanvasId);
            ctx = canvas.getContext("2d"),
            shadowCtx = shadowCanvas.getContext("2d"),
            width = canvas.width = shadowCanvas.width = window.innerWidth,
            height = canvas.height = shadowCanvas.height = window.innerHeight;

        function randomCircle() {
            let x = Math.random() * width,
                y = Math.random() * height,
                r = Math.random() * radius * scale,
                distCenter = Math.hypot(width / 2 - x, height / 2 - y),
                probability = Math.exp(-distCenter / circleWeight);

            if (Math.random() < probability) {
                // Original Canvas
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 2 * Math.PI, false);
                ctx.fillStyle = color;
                ctx.fill();   

                // Shadow Canvas
                shadowCtx.beginPath();
                shadowCtx.arc(x+1, y+1, r, 0, 2 * Math.PI, false);  // shadow slightly offset by 10px
                shadowCtx.fillStyle = shadowColor;
                shadowCtx.fill(); 
            }
        }

        for (let i = 0; i < circleAmount; i++) {
          randomCircle();
        }
    }


    const textDiv = document.getElementById("social");

}

const depths = [
    {
      elements: [document.getElementById('depth1'), document.getElementById('depth1shadow')],
      ratio: 50, translate: -300,
      ratioShadow: 30, translateShadow: -320
    },
    {
      elements: [document.getElementById('depth2'), document.getElementById('depth2shadow')],
      ratio: -100, translate: -200,
      ratioShadow: -60, translateShadow: -220
    },
    {
      elements: [document.getElementById('depth3'), document.getElementById('depth3shadow')],
      ratio: 150, translate: -100,
      ratioShadow: 100, translateShadow: -120
    },
  ];
  const boxes = [
      {element: document.getElementById('social'), ratio: 200, translate: 100, xShadow: 12, yShadow: 12, blur: 5, offsetX: 10, offsetY:10, range: 600},
    ];
  
  // Track mouse position
let mousePos = {x: 0, y: 0};

// Add random rotation properties
depths.forEach(obj => {
    obj.xRandom = Math.random();
    obj.yRandom = Math.random();
    obj.xDir = 1;
    obj.yDir = 1;
  });
  boxes.forEach(obj => {
    obj.xRandom = Math.random();
    obj.yRandom = Math.random();
    obj.xDir = 1;
    obj.yDir = 1;
  });

  function updateRotation() {
    depths.forEach(depthObj => {
      depthObj.xRandom += (Math.random() * 0.5 - 1) * depthObj.xDir; 
      depthObj.yRandom += (Math.random() * 0.5 - 1) * depthObj.yDir; 
  
      let xAxis = (window.innerWidth/2 - mousePos.x + depthObj.xRandom);
      let yAxis = (window.innerHeight/2 - mousePos.y + depthObj.yRandom);
  
      let xAxisDepth = xAxis / (depthObj.ratio*2);
      let yAxisDepth = yAxis / (depthObj.ratio*2);
      depthObj.elements[0].style.transform = `rotateY(${xAxisDepth}deg) rotateX(${yAxisDepth}deg) translateZ(${depthObj.translate}px)`;
  
      let xAxisShadow = xAxis / (depthObj.ratioShadow*2);
      let yAxisShadow = yAxis / (depthObj.ratioShadow*2);
      depthObj.elements[1].style.transform = `rotateY(${xAxisShadow}deg) rotateX(${yAxisShadow}deg) translateZ(${depthObj.translateShadow}px)`;
    });
  boxes.forEach(depthObj => {
    depthObj.xRandom += Math.random() * 0.025 - 0.05;
    depthObj.yRandom += Math.random() * 0.025 - 0.05;

    let xAxis = (window.innerWidth/2 - mousePos.x + depthObj.xRandom) / (depthObj.ratio*2);
    let yAxis = (window.innerHeight/2 - mousePos.y + depthObj.yRandom) / (depthObj.ratio*2);
    depthObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${depthObj.translate}px)`;

    let shadowX = (mousePos.x - window.innerWidth / 2) / depthObj.range * depthObj.xShadow + depthObj.offsetX;
    let shadowY = (mousePos.y - window.innerHeight / 2) / depthObj.range * depthObj.yShadow + depthObj.offsetY;
    depthObj.element.style.boxShadow = `${shadowX}px ${shadowY}px ${depthObj.blur}px rgba(0,0,0,0.2)`;
  });

  

  requestAnimationFrame(updateRotation);
}

// Change direction every 6 seconds
setInterval(() => {
    depths.forEach(obj => {
      obj.xDir *= -1;
      obj.yDir *= -1;
    });
    boxes.forEach(obj => {
      obj.xDir *= -1;
      obj.yDir *= -1;
    });
  }, 6000);
  

// Update mouse position on move
function handleMouseMove(e) {
  mousePos.x = e.pageX;
  mousePos.y = e.pageY;
}

document.addEventListener('mousemove', handleMouseMove);
document.addEventListener('touchmove', (e) => {
  mousePos.x = e.touches[0].pageX;
  mousePos.y = e.touches[0].pageY;
});

updateRotation(); 

document.getElementById('reload-button').addEventListener('click', function() {
    location.reload(); 
});