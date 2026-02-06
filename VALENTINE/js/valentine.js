const dialog = document.getElementById("my-modal");
const openButton = document.getElementById("suprise-btn");
const closeButton = document.getElementById("close-modal-btn");

const body = document.querySelector("body");
function showingModal() {
  dialog.showModal();
  body.style.opacity = "20%";
}

function closingModal() {
  dialog.close();
  
  body.style.opacity = "100%";

}

openButton.addEventListener("click", showingModal);
dialog.addEventListener("click", closingModal);
