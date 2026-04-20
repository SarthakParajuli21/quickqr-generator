const qrInput = document.getElementById("qrInput");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const qrContainer = document.getElementById("qrContainer");
const downloadBtn = document.getElementById("downloadBtn");
const errorMessage = document.getElementById("errorMessage");

let currentCanvas = null;

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = "";
}

function resetQRBox() {
  qrContainer.innerHTML = `<p class="placeholder-text">Your QR code will appear here</p>`;
  downloadBtn.disabled = true;
  currentCanvas = null;
}

function generateQRCode() {
  const inputValue = qrInput.value.trim();

  clearError();

  if (!inputValue) {
    showError("Please enter text or a link first.");
    resetQRBox();
    return;
  }

  qrContainer.innerHTML = "";

  const canvas = document.createElement("canvas");

  QRCode.toCanvas(
    canvas,
    inputValue,
    {
      width: 220,
      margin: 2,
      color: {
        dark: "#111827",
        light: "#ffffff"
      }
    },
    function (error) {
      if (error) {
        showError("Something went wrong while generating the QR code.");
        resetQRBox();
        return;
      }

      qrContainer.appendChild(canvas);
      currentCanvas = canvas;
      downloadBtn.disabled = false;
    }
  );
}

function downloadQRCode() {
  if (!currentCanvas) return;

  const link = document.createElement("a");
  link.download = "quickqr.png";
  link.href = currentCanvas.toDataURL("image/png");
  link.click();
}

function clearAll() {
  qrInput.value = "";
  clearError();
  resetQRBox();
}

generateBtn.addEventListener("click", generateQRCode);
downloadBtn.addEventListener("click", downloadQRCode);
clearBtn.addEventListener("click", clearAll);

qrInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    generateQRCode();
  }
});

resetQRBox();