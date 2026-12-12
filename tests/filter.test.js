import test from "node:test";
import assert from "node:assert/strict";
import { filterUsers, sortUsers } from "../js/filter.js";

const sampleUsers = [
  {
    name: "Zara Khan",
    email: "zara@example.com",
    role: "Designer",
    department: "Design",
  },
  {
    name: "Adam Lee",
    email: "adam@example.com",
    role: "Developer",
    department: "Engineering",
  },
  {
    name: "Mina Ali",
    email: "mina@example.com",
    role: "Developer",
    department: "Engineering",
  },
];

test("filters users by name without case sensitivity", () => {
  assert.deepEqual(filterUsers(sampleUsers, "zArA"), [sampleUsers[0]]);
});

test("filters users by department", () => {
  assert.deepEqual(filterUsers(sampleUsers, "", "Engineering"), [
    sampleUsers[1],
    sampleUsers[2],
  ]);
});

test("combines search and department filters", () => {
  assert.deepEqual(filterUsers(sampleUsers, "developer", "Engineering"), [
    sampleUsers[1],
    sampleUsers[2],
  ]);
});

test("sorts users by name in ascending order without mutating input", () => {
  const result = sortUsers(sampleUsers, "name-asc");
  assert.deepEqual(
    result.map((user) => user.name),
    ["Adam Lee", "Mina Ali", "Zara Khan"],
  );
  assert.equal(sampleUsers[0].name, "Zara Khan");
});


test("sorts users by name in descending order", () => {
  const result = sortUsers(sampleUsers, "name-desc");

  assert.deepEqual(
    result.map((user) => user.name),
    ["Zara Khan", "Mina Ali", "Adam Lee"],
  );
});

