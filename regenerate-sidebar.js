`use strict`;
const FileSystem = require(`fs`);
const Path = require(`path`);

// This script will automatically generate the sidebar
// of the repo by processing the givwn file structure and
// markdown files. This is a command line program that
// is run using node.js.
// Parameters:
const WIKI_PATH_ROOT = `https://github.com/JSchoppe/CindyBrock-LegendOfTheKeytar/wiki/`;
const README_EXTENSION = `.md`;
const TARGET_FILES =
[
    `./_Sidebar.md`,
    `./Home.md`
];
const SIDEBAR_HEADER = `**Wiki Contents**\n`;
const CONTENT_FOOTER = `\n`;


// Returns the root object containing the top level of
// page links and all their descendents down to the
// level of marked headers in the MDs (similar to Pages list).
const GenerateHeaderTreeRecursive = (currentHead, directory) =>
{
    const readmePaths = GetFilesOfExtensionPaths(directory, README_EXTENSION);
    const folderPaths = GetFolderPaths(directory);
    for (path of readmePaths)
        currentHead.readmes.push(path);
    for (path of GetFolderPaths(directory))
    {
        const child = { };
    }
};
// Parses a markdown file and returns the header tree.
const GenerateHeaderTreeFromFile = (currentHead, path) =>
{

};

// Gets the paths of all files with extension in the given directory.
const GetFilesOfExtensionPaths = (directory, extension) =>
{
    const filesOfExtension = [];
    for(listing of FileSystem.readdirSync(directory, { withFileTypes: true }))
        if(listing.isFile() && Path.extname(listing.name) === extension)
            filesOfExtension.push(Path.join(directory, listing.name));
    return filesOfExtension;
};
// Gets the paths of all folders in the given directory.
const GetFolderPaths = (directory) =>
{
    const folderPaths = [];
    for(listing of FileSystem.readdirSync(directory, { withFileTypes: true }))
        if(listing.isDirectory())
            folderPaths.push(Path.join(directory, listing.name));
    return folderPaths;
};

// Create the tree starting from the folder that this
// script is in. The returned structure will be the
// same at each depth.
const tree = { name: ``, readmes: [], children: [] };
GenerateHeaderTreeRecursive(tree, ``);

const sidebarContent = `Categories\n`;

// Write the sidebar content to file.
File