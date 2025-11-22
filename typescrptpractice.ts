type genericType<x> = x[]
const aee:genericType<string> = ["jlk","kjlkj"]


// const add = (a,b) =>{
//    console.log(a + b)
// }
// add(5,6)



const add = (a:number,b:number) =>{
   console.log(a + b)
}
add(5,6)

interface Developerr<T> {
    name: string;
    salary: number;
    device: {
        brand: string;
        model: string;
        realeseYear: string;
    }
    smartWatch: T
   
}
const poorDeveloperr:Developerr<{
   police:string
}> = {
    name: 'me prre',
    salary: 20,
    device: {
        model: 'lenevo',
        brand: 'car',
        realeseYear: "100",
    },
     smartWatch:{
      police:'jhkj'
     }
}

