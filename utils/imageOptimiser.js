const sharp = require("sharp");
const fs = require("fs");

async function optimisePassport(filePath) {

    const tempPath =
        `${filePath}.optimised.jpg`;

    await sharp(filePath)
        .rotate()
        .resize({
            width: 1600,
            height: 1600,
            fit: "inside",
            withoutEnlargement: true
        })
        .jpeg({
            quality: 85
        })
        .withMetadata({
            density: 72
        })
        .toFile(tempPath);

    fs.unlinkSync(filePath);

    fs.renameSync(
        tempPath,
        filePath
    );

    return filePath;

}

module.exports = {
    optimisePassport
};