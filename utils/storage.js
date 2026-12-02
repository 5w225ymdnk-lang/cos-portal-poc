const fs = require("fs");
const path = require("path");

const uploadDirectory =
    process.env.NODE_ENV === "test"
        ? "test-uploads"
        : "uploads";

function getFilePath(fileName) {
    return path.join(
        __dirname,
        "..",
        uploadDirectory,
        fileName
    );
}

async function saveFile(
    sourcePath,
    fileName
) {
    return fileName;
}

async function readFile(
    fileName
) {
    return fs.readFileSync(
        getFilePath(fileName)
    );
}

async function fileExists(
    fileName
) {
    return fs.existsSync(
        getFilePath(fileName)
    );
}

async function getFileUrl(
    fileName
) {
    return `/uploads/${fileName}`;
}

module.exports = {
    saveFile,
    readFile,
    fileExists,
    getFileUrl,
    getFilePath
};