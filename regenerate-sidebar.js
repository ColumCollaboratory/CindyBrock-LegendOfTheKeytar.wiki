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
const IGNORED_IN_TREE = 
[
    `_Sidebar.md`
];
const SIDEBAR_ROOT = `Wiki Contents`;


const REGEX_H = [
    /(?<=^# ).+$|(?<=^<h1>).+(?=<\/h1>$)/gm,
    /(?<=^## ).+$|(?<=^<h2>).+(?=<\/h2>$)/gm,
    /(?<=^### ).+$|(?<=^<h3>).+(?=<\/h3>$)/gm,
    /(?<=^#### ).+$|(?<=^<h4>).+(?=<\/h4>$)/gm,
    /(?<=^##### ).+$|(?<=^<h5>).+(?=<\/h5>$)/gm,
    /(?<=^###### ).+$|(?<=^<h6>).+(?=<\/h6>$)/gm
];


// Returns the root object containing the top level of
// page links and all their descendents down to the
// level of marked headers in the MDs (similar to Pages list).
const GenerateHeaderTreeRecursive = (currentHead, directory) =>
{
    const readmePaths = GetFilesOfExtensionPaths(directory, README_EXTENSION);
    const folderPaths = GetFolderPaths(directory);
    let isValid = readmePaths.length > 0;
    for (path of folderPaths)
    {
        const newChild = {
            name: Path.basename(path),
            link: ``,
            onPage: false,
            children: []
        };
        if (GenerateHeaderTreeRecursive(newChild, path))
        {
            isValid = true;
            currentHead.children.push(newChild);
        }
    }
    for (path of readmePaths)
    {
        if (!IGNORED_IN_TREE.includes(Path.basename(path)))
        {
            const newChild = {
                name: NicifyReadmeName(Path.basename(path)),
                link: ``,
                onPage: false,
                children: []
            };
            currentHead.children.push(newChild);
            GenerateHeaderTreeFromFile(newChild, path);
        }
    }
    return isValid;
};
// Parses a markdown file and returns the header tree.
const GenerateHeaderTreeFromFile = (currentHead, path) =>
{
    // Get all of the file headers.
    // A dummy line is used here because there is an issue
    // where line 1 does not match expressions with ^.
    const content = `dummy line\n` + FileSystem.readFileSync(path, { encoding: `utf8` });
    const headers = [];
    for (let i = 0; i < REGEX_H.length; i++)
    {
        const headersI = GetAllRegexMatches(content, REGEX_H[i]);
        // Add header level for processing.
        for (match of headersI)
            match.level = i;
        headers.push(...headersI);
    }
    if (headers.length > 0)
    {
        // Sort the headers by their index order.
        headers.sort((lhs, rhs) => { return lhs.index > rhs.index; });
        // Make sure the header order is logical.
        ValidateHeaderStructure(headers, path);
        // Process the structure into the current head.
        let headStack = [ currentHead ];
        let priorChild = currentHead;
        let depth = headers[0].level;
        for (let i = 0; i < headers.length; i++)
        {
            const newChild = {
                name: headers[i].text,
                link: `${currentHead.name}#${KebabCase(headers[i].text.toLowerCase())}`,
                onPage: true,
                children: []
            };
            if (headers[i].level > depth)
            {
                headStack.push(priorChild);
                depth++;
                headStack[headStack.length - 1].children.push(newChild);
            }
            else if (headers[i].level < depth)
            {
                const pops = depth - headers[i].level;
                for (let j = 0; j < pops; j++)
                {
                    headStack.pop();
                    depth--;
                }
                headStack[headStack.length - 1].children.push(newChild);
            }
            else
                headStack[headStack.length - 1].children.push(newChild);
            priorChild = newChild;
        }
    }
};
const GetAllRegexMatches = (content, regex) =>
{
    // Reset the regex.
    regex.lastIndex = 0;
    const matches = [];
    // Process all regex matches.
    let match;
    while((match = regex.exec(content)) !== null)
        matches.push({ text: match[0], index: match.index });
    return matches;
};
const ValidateHeaderStructure = (headers, path) =>
{
    // No header can be a lower level than
    // the first header. IE a document
    // that starts with h2 can't then go to h1.
    const rootLevel = headers[0].level;
    // Additionally the best practice of going
    // down one level at a time will be enforced.
    // All increases of depth can be no greater than one.
    for (let i = 1; i < headers.length; i++)
    {
        // Notify of issues in the readme file.
        if (headers[i].level < rootLevel)
            throw `Headers in file are invalid. The first header must be on the top level. ${path}`;
        else if (headers[i].level - headers[i - 1].level > 1)
            throw `Headers in file are not allowed to jump multiple levels at once. ${path}`;
    }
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
const KebabCase = (string) =>
{
    let newString = string;
    while(newString.includes(` `))
        newString = newString.replace(` `, `-`);
    while(newString.includes(`:`))
        newString = newString.replace(`:`, ``);
    return newString;
};
const NicifyReadmeName = (string) =>
{
    let newString = string.replace(README_EXTENSION, ``);
    while(newString.includes(`-`))
        newString = newString.replace(`-`, ` `);
    return newString;
};


// Create the tree starting from the folder that this
// script is in. The returned structure will be the
// same at each depth.
const tree = { name: SIDEBAR_ROOT, link: ``, onPage: false, children: [] };
GenerateHeaderTreeRecursive(tree, `./`);

// Generate the sidebar content recursively.
let content = ``;
const GenerateSidebarRecursive = (currentHead, indentation) =>
{
    // Generate the HTML content
    // for this level.
    let linePrefix = `>`.repeat(indentation);
    if (linePrefix.length > 0) linePrefix += ` `;
    const f = currentHead.onPage ? `i` : `b`;
    let innerContent;
    if (currentHead.link !== ``)
        innerContent = `<${f}><a href="${WIKI_PATH_ROOT}${KebabCase(currentHead.link)}">${currentHead.name}</a></${f}>`;
    else
        innerContent = `<${f}>${currentHead.name}</${f}>`;
    // If there are no children we do not need
    // to wrap this header in a dropdown.
    if (currentHead.children.length === 0)
        content += `${linePrefix}${innerContent}<br>\n`;
    // Otherwise wrap in drop down and fill recursively.
    else
    {
        content += `${linePrefix}<details open>\n`;
        content += `${linePrefix}<summary>${innerContent}</summary>\n`;
        content += `${linePrefix}\n`;
        // Handle children.
        for (child of currentHead.children)
            GenerateSidebarRecursive(child, indentation + 1);
        // Close the drop down wrap.
        content += `${linePrefix}\n`;
        content += `${linePrefix}</details>\n`;
    }
};
GenerateSidebarRecursive(tree, 0);

FileSystem.unlinkSync(`./_Sidebar.md`);
FileSystem.writeFileSync(`./_Sidebar.md`, content);