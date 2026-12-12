export function filterUsers(users, searchTerm = "", department = "all") {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.email.toLowerCase().includes(normalizedSearch) ||
      user.role.toLowerCase().includes(normalizedSearch);

    const matchesDepartment =
      department === "all" || user.department === department;

    return matchesSearch && matchesDepartment;
  });
}

export function sortUsers(users, sortBy = "name-asc") {
  const sortedUsers = [...users];

  if (sortBy === "name-desc") {
    return sortedUsers.sort((a, b) => b.name.localeCompare(a.name));
  }

  if (sortBy === "department") {
    return sortedUsers.sort(
      (a, b) =>
        a.department.localeCompare(b.department) ||
        a.name.localeCompare(b.name),
    );
  }

  return sortedUsers.sort((a, b) => a.name.localeCompare(b.name));
}
