
window.onload = function () {
    const scale = Math.min(window.innerWidth / 1366, 1); // Adjust scale based on device screen size

    function createTropicalColors() {
    const baseHue = Math.floor(Math.random() * 360);
    let colors = [];

    for (let i = 0; i < 5; i++) {
        // Slightly adjust hue and generate color
        const hue = baseHue + Math.floor(Math.random() * 20) - 10; // Hue slight adjustment

        // High saturation and lightness for tropical feel
        const saturation = Math.floor(Math.random() * 30) + 50; // 50 to 80
        const lightness = Math.floor(Math.random() * 28) + 52; // 52 to 80

        colors.push(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
    }
    console.log(colors);
    return colors;
    }

    let tropicalColors = createTropicalColors();

    // Get HSL values from the first color string
let [firstColorHue, firstColorSaturation, firstColorLightness] = tropicalColors[0].slice(4, -1).split(', ');

// Create the hue for the complementary color
const rand = Math.random();
const complementaryHue = Number(firstColorHue) + (rand > 0.5 ? 120 : 240) % 360;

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
    document.getElementById('reload-button').style.borderColor = tropicalColors[0];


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
  {element: document.getElementById('depth1'), ratio: 50, translate: -300},
  {element: document.getElementById('depth2'), ratio: -100, translate: -200},
  {element: document.getElementById('depth3'), ratio: 150, translate: -100},
];

const shadows = [
  {element: document.getElementById('depth1shadow'), ratio: 30, translate: -320},
  {element: document.getElementById('depth2shadow'), ratio: -60, translate: -220},
  {element: document.getElementById('depth3shadow'), ratio: 100, translate: -120},
];

const boxes = [
    {element: document.getElementById('social'), ratio: -200, translate: 100, xShadow: 12, yShadow: 12, blur: 5, offsetX: 10, offsetY:10, range: 600},
];



function updateRotation(event, touchEvent = false) {
  let xPosition = touchEvent ? event.touches[0].pageX : event.pageX;
  let yPosition = touchEvent ? event.touches[0].pageY : event.pageY;

  [...depths, ...shadows].forEach(depthObj => {
    let xAxis = (window.innerWidth/2 - xPosition) / (depthObj.ratio*2);
    let yAxis = (window.innerHeight/2 - yPosition) / (depthObj.ratio*2);
    depthObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${depthObj.translate}px)`;
  });

  boxes.forEach(depthObj => {
    let xAxis = (window.innerWidth/2 - xPosition) / (depthObj.ratio*2);
    let yAxis = (window.innerHeight/2 - yPosition) / (depthObj.ratio*2);
    depthObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${depthObj.translate}px)`;

    let shadowX = (xPosition - window.innerWidth / 2) / depthObj.range * depthObj.xShadow + depthObj.offsetX;
    let shadowY = (yPosition - window.innerHeight / 2) / depthObj.range * depthObj.yShadow + depthObj.offsetY;
    depthObj.element.style.boxShadow = `${shadowX}px ${shadowY}px ${depthObj.blur}px rgba(0,0,0,0.2)`;
  });
}



function isMobileDevice() {
  return (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
}

function randomMinMax(min, max){
  return Math.random() * (max - min) + min;
}

function mobileUpdate(){
  depths.forEach(depthObj => {
    let xAxis = randomMinMax(-6, 6);
    let yAxis = randomMinMax(-6, 6);

    depthObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${depthObj.translate}px)`;
    depthObj.element.style.transition = 'transform 5s linear'; 

    let shadowObj = shadows.find(item => item.element.id === `${depthObj.element.id}shadow`);
    
    if (shadowObj) {
      shadowObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${shadowObj.translate}px)`;
      shadowObj.element.style.transition = 'transform 5s linear';
    }
  });

  boxes.forEach(depthObj => {
    let xAxis = randomMinMax(-3, 3);
    let yAxis = randomMinMax(-3, 3);
    
    depthObj.element.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) translateZ(${depthObj.translate}px)`;
    depthObj.element.style.transition = 'transform 5s ease, box-shadow 5s ease'; 

    let shadowX = randomMinMax(10, 50);
    let shadowY = randomMinMax(10, 50);
    depthObj.element.style.boxShadow = `${shadowX}px ${shadowY}px ${depthObj.blur}px rgba(0,0,0,0.2)`;
  });
}

if(isMobileDevice()){
  mobileUpdate();
  setInterval(mobileUpdate, 5000);
} else {
  document.addEventListener('mousemove', (e) => updateRotation(e));
}
//document.addEventListener('touchmove', (e) => updateRotation(e, true));

document.getElementById('reload-button').addEventListener('click', function() {
    location.reload(); 
});