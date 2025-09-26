import fs from 'fs';

//Leer el archivo de manera asincrónica
fs.readFile('./data/example.txt','utf8', (error,data)=>{
    if (err) throw err;
    console.log ('Contenido del archivo:', data);
});

//Escribir en un nuevo archivo
fs.writeFile ('./data/newfile.txt', 'Contenido nuevo',(err)=>{
    if (err) throw err;
    console.log ('Archivo creado escrito');
    });

//Renombrar un archivo
fs. rename ('./data/newfile.txt', './data/renamedfile.txt',(err) =>{
    if (err) throw err;
    console.log ('Archivo renombrado');
});