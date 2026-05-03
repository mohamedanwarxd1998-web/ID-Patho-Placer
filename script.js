const upload = document.getElementById("upload");
const userImage = document.getElementById("userImage");
const scaleXSlider = document.getElementById("scaleX");
const scaleYSlider = document.getElementById("scaleY");
const captureArea = document.getElementById("capture-area");

let currentScaleX = 1;
let currentScaleY = 1;
let currentX = 0;
let currentY = 0;

let isDragging = false;
let startX, startY;

upload.addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      userImage.src = e.target.result;
      userImage.style.display = 'block';
      
      currentScaleX = 1;
      currentScaleY = 1;
      currentX = 0;
      currentY = 0;
      scaleXSlider.value = 1;
      scaleYSlider.value = 1;
      
      userImage.onload = () => {
         userImage.style.width = '200px'; 
         userImage.style.height = 'auto';
         updateTransform();
      }
    };
    reader.readAsDataURL(file);
  }
});

scaleXSlider.addEventListener("input", function() {
    currentScaleX = parseFloat(this.value);
    updateTransform();
});

scaleYSlider.addEventListener("input", function() {
    currentScaleY = parseFloat(this.value);
    updateTransform();
});

userImage.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - currentX;
    startY = e.clientY - currentY;
    e.preventDefault();
});

window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    currentX = e.clientX - startX;
    currentY = e.clientY - startY;
    updateTransform();
});

window.addEventListener('mouseup', () => {
    isDragging = false;
});

function updateTransform() {
    userImage.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScaleX}, ${currentScaleY})`;
}

const imageMask = document.getElementById("image-mask");
const maskX = document.getElementById("maskX");
const maskY = document.getElementById("maskY");
const maskWidth = document.getElementById("maskWidth");
const maskHeight = document.getElementById("maskHeight");

maskX.addEventListener("input", function() {
    imageMask.style.left = this.value + "px";
});

maskY.addEventListener("input", function() {
    imageMask.style.top = this.value + "px";
});

maskWidth.addEventListener("input", function() {
    imageMask.style.width = this.value + "px";
});

maskHeight.addEventListener("input", function() {
    imageMask.style.height = this.value + "px";
});

async function downloadImage(format) {
    const canvas = await html2canvas(captureArea, {
        scale: 2, 
        useCORS: true,
        backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL("image/png");

    if (format === 'png') {
        const link = document.createElement("a");
        link.download = "pathology_card.png";
        link.href = imgData;
        link.click();
    } 
    else if (format === 'pdf') {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save("pathology_card.pdf");
    }
}