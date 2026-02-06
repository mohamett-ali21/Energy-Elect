
const RATE = 0.41;

// GET / SET DB
function getDB() {
  return JSON.parse(localStorage.getItem("koronto_db")) || [] 
}
function setDB(db) {
   localStorage.setItem("koronto_db", JSON.stringify(db)) 
  }

// SAVE DATA
function save() {
  const n = document.getElementById("nameInput").value.trim();
  const d = document.getElementById("districtInput").value;
  const b = document.getElementById("blockInput").value.trim();
  const h = document.getElementById("houseInput").value.trim();
  const p = Number(document.getElementById("prevInput").value);
  const c = Number(document.getElementById("currInput").value);

  if (!n || !b || !h || isNaN(p) || isNaN(c) || c <= p) { alert("Fadlan xog sax ah geli"); return; }

  const kwh = c - p;
  const total = (kwh * RATE).toFixed(2);
  const id = `${d}-${b.toUpperCase()}-${h}`;

  const db = getDB();
  db.push({ id, name: n, dist: d, kwh, total, status: "Unpaid" });
  setDB(db);

  clearForm();
  update();
}

// CLEAR FORM
function clearForm() {
  document.getElementById("nameInput").value = "";
  document.getElementById("blockInput").value = "";
  document.getElementById("houseInput").value = "";
  document.getElementById("prevInput").value = "";
  document.getElementById("currInput").value = "";
}

// UPDATE DASHBOARD
function update() {
  const db = getDB();
  document.getElementById("cClients").innerText = db.length;
  document.getElementById("cKwh").innerText = db.reduce((s, i) => s + i.kwh,0);
  document.getElementById("cMoney").innerText = `$  ${db.reduce((s, i) => s + Number(i.total), 0).toFixed(2)}`;
  load();
}

// LOAD TABLE
function load() {
  const db = getDB();
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";
  db.forEach((i, idx) => {
    tbody.innerHTML += `
    <tr>
      <td>${i.id}</td>
      <td>${i.name}</td>
      <td>${i.dist}</td>
      <td>${i.kwh}</td>
      
      <td>$${i.total}</td>
      <td class="${i.status === "Paid" ? "paid" : "unpaid"}">${i.status}</td>
      <td>
        <button class="action-btn pay" onclick="pay(${idx})">Pay</button>
        <button class="action-btn del" onclick="del(${idx})">Del</button>
      </td>
    </tr>`;
  });
}

// PAY / DELETE
function pay(i) { 
  const db = getDB();
   db[i].status = "Paid"; 
  setDB(db);
   update(); 
}
function del(i) { 
  const db = getDB(); db.splice(i, 1); setDB(db);
   update(); 
  }



// SHOW SECTION
function show(id) {
  document.getElementById("reg").style.display = id === "reg" ? "block" : "none";
  document.getElementById("list").style.display = id === "list" ? "block" : "none";
}

window.onload = update;
