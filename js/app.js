import { users } from "./users.js";
import { filterUsers, sortUsers } from "./filter.js";

const searchInput = document.querySelector("#searchInput");
const departmentFilter = document.querySelector("#departmentFilter");
const sortSelect = document.querySelector("#sortSelect");
const userList = document.querySelector("#userList");
const resultCount = document.querySelector("#resultCount");
const emptyMessage = document.querySelector("#emptyMessage");

function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  card.innerHTML = `
    <div class="avatar" aria-hidden="true">${initials}</div>
    <h2></h2>
    <p class="user-role"></p>
    <a class="user-email"></a>
    <span class="department"></span>
  `;

  card.querySelector("h2").textContent = user.name;
  card.querySelector(".user-role").textContent = user.role;

  const emailLink = card.querySelector(".user-email");
  emailLink.textContent = user.email;
  emailLink.href = `mailto:${user.email}`;

  card.querySelector(".department").textContent = user.department;
  return card;
}

function renderUsers() {
  const filteredUsers = filterUsers(
    users,
    searchInput.value,
    departmentFilter.value,
  );
  const visibleUsers = sortUsers(filteredUsers, sortSelect.value);

  userList.replaceChildren(...visibleUsers.map(createUserCard));
  resultCount.textContent = `Showing ${visibleUsers.length} of ${users.length} users`;
  emptyMessage.hidden = visibleUsers.length !== 0;
}

searchInput.addEventListener("input", renderUsers);
departmentFilter.addEventListener("change", renderUsers);
sortSelect.addEventListener("change", renderUsers);

renderUsers();
