import path from 'path';

//Definir una ruta de archivo de ejemplo
const filePath = './data/example.txt';

//obtener el directorio base
const dirName = path.dirname (filePath);
console. log ('Directorio base:',dirName);

//Obtner el nombre del archivo sin extensión
const baseName = path.basename (filePath, '.txt');
console.log ('Nombre del archivo:',baseName);

//Obtener la extensión del archivo
const extName =  path.extName (filePath);
console.log ('Extensión del archivo:', extName);

//Crear una ruta unida
const newPath = path .join ('/user', 'docs', 'newfile.txt');
console.log ('Nueva ruta:',newPath);