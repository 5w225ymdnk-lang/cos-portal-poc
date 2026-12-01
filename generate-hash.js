const bcrypt = require("bcrypt");

bcrypt.hash(
    "admin",
    12
).then(console.log);