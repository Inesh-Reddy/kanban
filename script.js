// --DOM Elements--
const addBtn = document.querySelector(".add-btn");
const removeBtn = document.querySelector(".remove-btn");
const modalCont = document.querySelector(".modal-cont");
const mainCont = document.querySelector(".main-cont");
const textAreaCont = document.querySelector(".textArea-cont");
// -- flags --
let addTaskFlag = false;
let removeTaskFlag = false;
// --handlers--
addBtn.addEventListener("click", () => {
  addTaskFlag = !addTaskFlag;
  modalCont.style.display = addTaskFlag ? "flex" : "none";
});

removeBtn.addEventListener("click", () => {
  removeTaskFlag = !removeTaskFlag;
  removeBtn.style.color = removeTaskFlag ? "red" : "white";
  if (removeTaskFlag) alert("Delete mode activated");
});

// Function to create a ticket
function createTicket() {
  const ticketCont = document.createElement("div");
  ticketCont.setAttribute("class", "ticket-cont");
  ticketCont.innerHTML = `
    <div class="ticket-color"></div>
    <div class="ticket-id">1234</div>
    <div class="task-area">Random Task</div>
  `;
  mainCont.appendChild(ticketCont);
}

modalCont.addEventListener("keydown", (e) => {
  const keyPressed = e.key;
  console.log(keyPressed);

  if (keyPressed === "Shift") {
    createTicket();
    modalCont.style.display = "none";

    addTaskFlag = false;
    textAreaCont.value = "";
  }
});
