const fs = require("fs");
const path = require("path");

const uploadDir = path.join(
    __dirname,
    "..",
    "test-uploads"
);

beforeEach(() => {

    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir);
    }

    fs.readdirSync(uploadDir)
        .forEach(file => {

            fs.unlinkSync(
                path.join(uploadDir, file)
            );

        });

});