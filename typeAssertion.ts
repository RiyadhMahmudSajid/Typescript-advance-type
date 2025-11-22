let anything:any

anything = 'yg';
(anything as string).charAt
//হেই TypeScript, আমি জানি anything আসলে একটি string।
//তাই এটাকে string হিসেবে treat করো।

const kgToGMConverter = (input):string | number | undefined =>{
     if(typeof input === "number"){
        return input * 1000
     }
     else if(typeof input === "string"){
        const [value] = input.split(" ")
        return `the value is ${Number(value)*1000}`

     }
     
}
const result1 = kgToGMConverter(2)as number
console.log(result1)
const result2 = kgToGMConverter("2 kg") as string
console.log(result2)

type CustomError = {
    message: string
}
try{

}catch(err){
    console.log((err as CustomError).message)
}

const error:string = 'kjkjkj'