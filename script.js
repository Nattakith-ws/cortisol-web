const imageInput = document.getElementById("imageInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let img = new Image();

imageInput.addEventListener("change", e => {
  const reader = new FileReader();
  reader.onload = () => img.src = reader.result;
  reader.readAsDataURL(e.target.files[0]);
});

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;
  ctx.drawImage(img, 0, 0);
};

function analyze() {
  if (!img.src) return alert("Upload image first");
  const c = sample(canvas.height * 0.45);
  const t = sample(canvas.height * 0.55);
  const r = t / c;
  let level = r < 0.4 ? "Very Low" :
              r < 0.7 ? "Low" :
              r < 1.0 ? "Normal" :
              r < 1.3 ? "High" : "Very High";
  document.getElementById("result").innerHTML =
    `Cortisol Level: <span style="color:#d81b60">${level}</span>`;
}

function sample(y) {
  let s = 0, n = 0;
  for (let x = canvas.width*0.2; x < canvas.width*0.8; x += 5) {
    const p = ctx.getImageData(x, y, 1, 1).data;
    s += (p[0]+p[1]+p[2])/3; n++;
  }
  return s/n;
}
