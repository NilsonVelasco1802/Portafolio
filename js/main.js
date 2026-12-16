const nombre = "Nilson Arley Velasco Gonzalez";
const rol = "Developer Backend";
const ciudad = "Medellín";
let Practica = 1;
let disponible = true;
const correo = "nilsonvelasco459@gmail.com";
const github = "https://github.com/NilsonVelasco1802";
const frase = "Desarrolla para el futuro.";
const sitioWeb = null;

console.table([
    { dato: "nombre", valor: nombre, tipo: typeof nombre },
    { dato: "rol", valor: rol, tipo: typeof rol },
    { dato: "ciudad", valor: ciudad, tipo: typeof ciudad },
    { dato: "Practica", valor: Practica, tipo: typeof Practica },
    { dato: "disponible", valor: disponible, tipo: typeof disponible },
    { dato: "correo", valor: correo, tipo: typeof correo },
    { dato: "github", valor: github, tipo: typeof github },
    { dato: "frase", valor: frase, tipo: typeof frase },
    { dato: "sitioWeb", valor: sitioWeb, tipo: typeof sitioWeb }
]);

const tarjeta = `
Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de práctica: ${Practica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}
`;

console.log(tarjeta);