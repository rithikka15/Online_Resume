function updateResume() {
  set("rName", "nameInput");
  set("rCity", "cityInput");
  set("rEmail", "emailInput");
  set("rPhone", "phoneInput");
  set("rLink", "linkInput");
  set("rObj", "objInput");
  set("rDec", "decInput");
  setDatePlace();

  // Education
  setList("rEdu", "eduInput");

  // Project
  let lines = document.getElementById("projInput").value.split("\n");
  document.getElementById("rProjTitle").innerText = lines[0];
  setListFromArray("rProjPoints", lines.slice(1));

  // Skills
  setList("rTech", "techInput");
  setList("rSoft", "softInput");
  setList("rLang", "langInput");
  setList("rHobby", "hobbyInput");
}

function set(idOut, idIn) {
  document.getElementById(idOut).innerText =
    document.getElementById(idIn).value;
}

function setList(listId, inputId) {
  let box = document.getElementById(listId);
  box.innerHTML = "";
  let lines = document.getElementById(inputId).value.split("\n");
  lines.forEach(l => {
    if (l.trim() !== "") {
      let li = document.createElement("li");
      li.innerText = l;
      box.appendChild(li);
    }
  });
}

function setListFromArray(listId, arr) {
  let box = document.getElementById(listId);
  box.innerHTML = "";
  arr.forEach(l=>{
    if (l.trim() !== "") {
      let li = document.createElement("li");
      li.innerText = l;
      box.appendChild(li);
    }
  });
}

function setDatePlace() {
  document.getElementById("rDate").innerText =
    "Date: " + document.getElementById("dateInput").value;
  document.getElementById("rPlace").innerText =
    "Place: " + document.getElementById("placeInput").value;
}
function downloadPDF() {
  window.print();
}
