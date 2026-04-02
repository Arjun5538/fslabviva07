const express = require("express");
const router = express.Router();

const {
    makeUser,
    grabUsers,
    oneUser,
    changeUser,
    killUser
} = require("../controllers/userCtrl");

router.post("/", makeUser);
router.get("/", grabUsers);
router.get("/:id", oneUser);
router.put("/:id", changeUser);
router.delete("/:id", killUser);

module.exports = router;
