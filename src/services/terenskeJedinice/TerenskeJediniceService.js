import { terenskeJedinice } from "./TerenskeJedinicePodaci";


// 1/4 Read od CRUD
async function get(){
    return {data: terenskeJedinice}
}

async function getBySifra(sifra) {
    return {data: terenskeJedinice.find(j => j.sifra === parseInt(sifra))}
}

// 2/4 Create od CRUD
async function dodaj(jedinica){
    if(terenskeJedinice.length === 0){
        jedinica.sifra = 1
    } else {
        jedinica.sifra = terenskeJedinice[terenskeJedinice.length - 1].sifra + 1
    }
    terenskeJedinice.push(jedinica)
}

// 3/4 Update od CRUD
async function promjeni(sifra, jedinica) {
    const index = nadiIndex(sifra)
    terenskeJedinice[index] = {...terenskeJedinice[index], ...jedinica}
}

function nadiIndex(sifra){
    return terenskeJedinice.findIndex(j => j.sifra === parseInt(sifra))
}


export default{
    get,
    getBySifra,
    dodaj,
    promjeni
}
