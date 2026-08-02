const fs = require("fs");
const path = require("path");

const imageExtensions = [".jpg", ".jpeg", ".png", ".JPG", ".JPEG", ".PNG"];

const memorizationFolder = path.join(__dirname, "images", "memorization");
const recognitionFolder = path.join(__dirname, "images", "recognition");

let memorizationImages=[];
let recognitionImages=[];

function scanFolder(folder) {
    const items = fs.readdirSync(folder);

    items.forEach(item => {

        const fullPath = path.join(folder, item);

        if (fs.statSync(fullPath).isDirectory()) {
            scanFolder(fullPath);
        }
        else {

            const ext = path.extname(item);

            if(imageExtensions.includes(ext)){

                const relativePath = fullPath
                    .replace(__dirname + "\\", "")
                    .replace(/\\/g,"/");

                if(relativePath.includes("memorization")){
                    memorizationImages.push(relativePath);
                }
                else if(relativePath.includes("recognition"))
                {
                    recognitionImages.push(relativePath);
                }

            }

        }

    });
}

scanFolder(memorizationFolder);
scanFolder(recognitionFolder);

memorizationImages.sort();
recognitionImages.sort();

const output = `
const memorizationImages = ${JSON.stringify(memorizationImages, null, 4)};

const recognitionImages = ${JSON.stringify(recognitionImages, null, 4)};
`;

fs.writeFileSync(path.join(__dirname,"js","data.js"),output);

console.log("--------------------------------");
console.log("Memorization Images :", memorizationImages.length);
console.log("Recognition Images :", recognitionImages.length);
console.log("data.js generated successfully.");
console.log("--------------------------------");