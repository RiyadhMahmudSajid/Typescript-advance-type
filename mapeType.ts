const arrayofNum: number[] = [1,4,6]
const arrayofString:string[] = ["1","4","6"]

const arrayofStringMap: string[] =
arrayofNum.map((num)=>num.toString())

type ArreaOfNum = {
    height:number,
    width:number
}

type height = ArreaOfNum["height"]

// type AreaofString = {
//     height:string,
//     width:string
// }

// type AreaofString = {
//     [key in keyof ArreaOfNum]:string
// }
// type AreaofString = {
//     [key in "height" | "width"]:string
// }
type Area<T> = {
    [key in keyof T]:T[key]
}
const arr1: Area<{height:string;width:number}> ={
   height:'50',
   width:12
}

