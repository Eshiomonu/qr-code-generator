function generateQR() {
  const text = document.getElementById("text").value;

  if (!text) {
    alert("Please enter text or URL");
    return;
  }

  if (!text.trim()) {
  alert("Please enter valid content");
  return;
}

  document.getElementById("qrcode").innerHTML = "";

  new QRCode(document.getElementById("qrcode"), {
    text: text,
    width: 300,
    height: 300
  });
}