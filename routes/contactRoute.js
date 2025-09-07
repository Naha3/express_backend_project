const express = require("express");
const router = express.Router();
const { getAllContacts } = require("../controller/contactController");

router.route("/").get(getAllContacts);

module.exports = router;