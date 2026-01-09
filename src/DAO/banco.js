const USERS =[
    {id:"1", name:"Maria", email:"maria@exemple.com", password:"123456"},
    {id:"2", name:"João", email:"joao@exemple.com", password:"123456"},
    {id:"4", name:"José", email:"jose@exemple.com", password:"123456"},
    {id:"5", name:"Ana", email:"ana@exemple.com", password:"123456"},
    {id:"6", name:"Mario", email:"mario@exemple.com", password:"123456"}
];
const PRODUTOS =[
    { id:"1", name:"Coca-cola", codigoBarra:"547896321445254", dataCadastro:"05/08/2025"},
    { id: "2", name: "Pepsi", codigoBarra: "984561237845123", dataCadastro: "06/08/2025" },
    { id: "3", name: "Guaraná Antarctica", codigoBarra: "123789456321987", dataCadastro: "06/08/2025" },
    { id: "4", name: "Fanta Laranja", codigoBarra: "456123789654321", dataCadastro: "07/08/2025" },
    { id: "5", name: "Sprite", codigoBarra: "789456123987654", dataCadastro: "07/08/2025" },
    { id: "6", name: "Água Mineral", codigoBarra: "321654987123456", dataCadastro: "08/08/2025" },
    { id: "7", name: "Suco de Laranja", codigoBarra: "654987321456789", dataCadastro: "08/08/2025" },
    { id: "8", name: "Suco de Uva", codigoBarra: "987321654789123", dataCadastro: "09/08/2025" },
    { id: "9", name: "Energético", codigoBarra: "147258369852147", dataCadastro: "09/08/2025" },
    { id: "10", name: "Chá Gelado", codigoBarra: "369852147258369", dataCadastro: "10/08/2025" }
];

export function users(){
    return USERS;
}

export function produto(){
    return PRODUTOS;
}



