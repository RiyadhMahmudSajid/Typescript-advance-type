type GenericArray<value> = Array<value>
// type GenericArray = Array<boolean>

// const frends:string[] = ["mr x","mr y","mr z"]
// const frends:Array<string> = ["mr x","mr y","mr z"]
const frends:GenericArray<string> = ["mr x","mr y","mr z"]

//const userList:GenericArray<object>
// type User = {name:string,age:number}
const userList:GenericArray<{name:string,age:number}> = [
    {
        name:'sakid',
        age: 2
    },
    {
        name:'sakib',
        age: 3
    },
]
// jate je kono kisu dhukano na jai tai object ar
// khatre vinno vabe dite hoy

const roleNumber:number[] = [4,7,11]

// const isEligable: GenericArray = [true,false,true]


type Cordinate<x,y> = [x,y]
const cordinate1:Cordinate<number,number>=[20,30]
const cordinate2:Cordinate<string,string>=["20","30"]








