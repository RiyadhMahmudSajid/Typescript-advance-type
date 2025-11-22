type User = {
    name: string;
    age: number;
}
type role = {
    role : 'admin' | 'user'
}
type UsereithROle = User & role


const user1: User = {
    name: 'rade',
    age: 1
}
const user3: UsereithROle = {
    name: 'sajid',
    age: 2,
    role:'admin'
}
type IsAdmin = boolean;
const IsAdmin : IsAdmin = true;
// interface sudhu non premitive mane 
// object array function
interface Iuser {
    name:string;
    age: number;
}
const user2: Iuser = {
    name: 'sajid',
    age: 2
}
interface IuserWithRole extends Iuser {
    role : 'admin' | 'user'

}
const user4: IuserWithRole = {
    name: 'rade',
    age: 1,
    role:'admin'
}
// object type coto hole ata(interface) babohar korte pari
// ar boro hoel alis

type Add = (num1:number,num2:number) => number

interface add {
    (num1:number,num2:number) : number
}
const add:Add  = (num1,num2) => num1 + num2;


interface Ifriend {
  [index:number]:string
}
const friends: Ifriend = ["a","b"]
 

