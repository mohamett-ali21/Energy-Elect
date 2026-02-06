//RATE
const RATE = 0.41

document.getElementById("calcid").addEventListener("click",calc)
//save dt
function setDB(db) {
    return localStorage.setItem("elect", JSON.stringify(db));
}
function getDB() {
    return JSON.parse(localStorage.getItem("elect")) || [];
}
//action &validate

function calc() {
    const n = document.getElementById("nameInput").value.trim();
    const d = document.getElementById("districtInput").value;
    const h = document.getElementById("houseInput").value;
    const p = Number(document.getElementById("prevInput").value);
    const c = Number(document.getElementById("currInput").value);

    if (!n || !d || !h || isNaN(p) || isNaN(c)) {
        alert("Please fill all fields correctly.");
        return;
    }
    if (c <= p) {
        alert("Current reading must be greater than previous reading.");
        return;
    }
    if (c < 0 || p < 0) {
        alert("Readings must be positive numbers.");
        return;
    }

    let kwh = c - p
    let total = (kwh * RATE).toFixed(2)
    let id = `${d}-${h}`

    const db = getDB();
    db.push({ id, District: d, Name: n, kwh, status: "unpaid", total });
    setDB(db)
    result();
    clear()
}

function clear() {
    document.getElementById("nameInput").value = "";
    document.getElementById("districtInput").value = "";
    document.getElementById("houseInput").value = "";
    document.getElementById("prevInput").value = "";
    document.getElementById("currInput").value = "";
}
function result() {
    const db = getDB();
    const tbody = document.getElementById("tbody");
    tbody.innerHTML = "";
    db.forEach((i, idx) => {
        tbody.innerHTML += `
    <tr>
    <td>${i.id}</td>
    <td>${i.Name}</td>
    <td>${i.District}</td>
    <td>${i.kwh}</td>
  <td>$${i.total}</td>
      <td class="${i.status === "paid" ? "paid" : "unpaid"}">${i.status}</td>
    <td>
        <button class="action-btn pay" onclick="pay(${idx})">Mark as Paid</button>
        <button class="action-btn del" onclick="del(${idx})">Remove Record</button>
    </td>
    </tr>
    `
    });
}
function pay(i) {
    const db = getDB();
    db[i].status = "paid"
    setDB(db)
    result()
}
function del(i) {
    const db = getDB();
    db.splice(i, 1);
    setDB(db)
    result()
}
window.onload = result
