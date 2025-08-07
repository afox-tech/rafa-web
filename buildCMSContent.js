/* eslint-disable no-undef */

var fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const OUTPUT_DIRECTORY = 'public/content';
const INPUT_CMS_DIRECTORY = 'public/content';
const OUTPUT_CMS_CONFIGS_DIRECTORY = 'src/cmsConfigs';

const readYamlFile = (filePath) => {
    try {
        console.log('Reading file: ' + filePath);
        const fileContent = fs.readFileSync (filePath, 'utf8');
        const jsonContent = yaml.load(fileContent);
        return jsonContent;
    } catch (e) {
        console.log(e);
    }
};

const writeJSONToFile = (filePath, jsonContent) => {
    try {
        console.log('Writing file: ' + filePath);
        fs.writeFileSync(filePath, JSON.stringify(jsonContent), {
            encoding: 'utf8',
            flag: 'wx'
        });
    } catch (e) {
        console.log(e);
    }
};

const deleteFolderRecursive = (folderPath) => {
    const files = fs.readdirSync(folderPath);
    files.forEach(file => {
        if (file !== '.gitkeep') {
            const filePath = path.join(folderPath, file);
            console.warn('Deleting file: ' + filePath);
            if (fs.lstatSync(filePath).isDirectory())
                fs.rmSync(filePath, { recursive: true, force: true });
            else
                fs.unlinkSync(filePath);
        }
    });
}

const readJSONFile = (filePath) => {
    try {
        console.log('Reading file: ' + filePath);
        const fileContent = fs.readFileSync (filePath, 'utf8');
        const jsonContent = JSON.parse(fileContent);
        return jsonContent;
    } catch (e) {
        console.log(e);
    }
};

const copyFile = (srcPath, destPath) => {
    try {
        console.log('Copying file: ' + srcPath + ' to ' + destPath);
        fs.copyFileSync(srcPath, destPath);
    } catch (e) {
        console.log(e);
    }
};

const main = () => {
    const { collections } = readYamlFile(path.join(__dirname, 'public/admin/config.yml'));
    const inputFolders = collections.map(collection => collection.name);

    deleteFolderRecursive(path.join(__dirname, `/${OUTPUT_DIRECTORY}`));
    deleteFolderRecursive(path.join(__dirname, `/${OUTPUT_CMS_CONFIGS_DIRECTORY}`));

    const outputFiles = [];
    inputFolders.forEach(folder => {
        const files = fs.readdirSync(path.join(__dirname, INPUT_CMS_DIRECTORY, folder));
        const outputFolder = path.join(__dirname, OUTPUT_DIRECTORY, folder);
        fs.mkdirSync(outputFolder, { recursive: true });
        
        files.forEach(file => {
            const filePath = path.join(__dirname, INPUT_CMS_DIRECTORY, folder, file);
            const newFilePath = path.join(outputFolder, `${file}`);
            copyFile(filePath, newFilePath);
            const cmsFileAsJSON = readJSONFile(filePath);
            delete cmsFileAsJSON['body'];
            cmsFileAsJSON['routePath'] = `${folder}/${path.parse(file).name}`;
            outputFiles.push(cmsFileAsJSON);
        });
        const postConfigFilePath = path.join(__dirname, OUTPUT_CMS_CONFIGS_DIRECTORY, `${folder}.json`);
        writeJSONToFile(postConfigFilePath, outputFiles);
    });
};

main();
