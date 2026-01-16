import express from "express";
const router = express.Router();

let users = [
  { id: 1, username: "Julius Maitudu" },
  { id: 2, username: "Esther Bako" },
  { id: 3, username: "Amazing Grace Emmanuel" },
  { id: 4, username: "Dillion Emmanuel" },
];

// get all users
router.get("/", (req, res) => {
  const limit = parseInt(req.query.limit);
  if (!isNaN(limit) && limit > 0) {
    return res.status(200).json(users.slice(0, limit));
  }
  res.status(200).json(users);
});

// get a single post
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((user) => user.id === id);
  if (!user) {
    return res
      .status(404)
      .send(`A user with the ID of ${id} could not be found.`);
  }
  res.status(200).json(user);
});

// post user
router.post("/", (req, res) => {
  const newUser = {
    id: users.length + 1,
    username: req.body.username,
  };
  if (!newUser.username) {
    return res.status(400).send(`Please enter a username`);
  }
  users.push(newUser);
  res.status(201).json(users);
});

// update user
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((user) => user.id === id);
  if (!user) {
    return res
      .status(404)
      .send(`A user with the ID of ${id} could not be found.`);
  }
  user.username = req.body.username;
  res.status(200).json(users);
});

// delete user
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((user) => user.id === id);
  if (!user) {
    return res
      .status(404)
      .send(`A user with the ID of ${id} could not be found.`);
  }
  users = users.filter((user) => user !== id);
  res.status(200).json(users);
});

export default router;
