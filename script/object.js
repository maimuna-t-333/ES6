const Mena={
    name: 'hena',
    Age:10,
    Friend:["hero", "sokina"],
   
}



Object.freeze(Mena)

Object.seal(Mena)

Mena. status="not found";

console.log(Object.keys(Mena))
console.log(Object.values(Mena))
console.log(Object.entries(Mena))



const Kena={
    name: 'hena',
    Age:10,
    Friend:["hero", "sokina"],
   
}

// for(let key in Kena){
//     console.log(`key:${key} value:${Kena[key]}`)

// }

for(let key of Object.entries(Kena)){
    console.log(key)
 }