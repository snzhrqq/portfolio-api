let profiles = [
  {
    id: 1,
    name: "Sanzhar Kadyrov",
    email: "sanzhar@example.com",
    title: "Backend Developer",
    bio: "Student at Astana IT University"
  },
  {
    id: 2,
    name: "Temirlan Murat",
    email: "temirlan@example.com",
    title: "Frontend Developer",
    bio: "Loves React and UI design"
  }
];

let nextId = 3;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((p) => p.id === id);
}

function create(data) {
  const { name, email, title, bio } = data;
  const profile = { id: nextId++, name, email, title, bio };
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const { name, email, title, bio } = data;
  profiles[index] = { id, name, email, title, bio };
  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return false;

  profiles.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };