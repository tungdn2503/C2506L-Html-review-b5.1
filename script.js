console.log("script loaded");
const form = document.getElementById("userForm");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userList = document.getElementById("userList");
let users = JSON.parse(localStorage.getItem("users")) || [];
function renderUsers() {
    userList.innerHTML = "";

    users.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td></td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><button class="delete-btn">Xóa</button></td>
        `;
        row.querySelector(".delete-btn").addEventListener("click", () => {
            users.splice(index, 1);
            saveLocal();
            renderUsers();
        });

        userList.appendChild(row);
    });

    updateIndex();
}
function saveLocal() {
    localStorage.setItem("users", JSON.stringify(users));
}

function updateIndex() {
    [...userList.querySelectorAll("tr")].forEach((row, index) => {
        row.children[0].innerHTML = `<b>${index + 1}</b>`;
    });
}
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = userName.value.trim();
    const email = userEmail.value.trim();

    users.push({ name, email });

    saveLocal();
    renderUsers();

    userName.value = "";
    userEmail.value = "";
});
renderUsers();
