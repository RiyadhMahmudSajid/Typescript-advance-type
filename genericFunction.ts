// const createArrayWithString = (value: string) => [value]

// const createArrayWithNumber = (value: number) => [value]

// const createArrayWithObject = (value: { id: number, name: string }) => {
//     return [value]
// }

// const arrStringf = createArrayWithString("Apple")
// const arrNumber = createArrayWithNumber(1)
// const arrObject = createArrayWithObject({
//     id: 1,
//     name: 'hasim'
// })

const createArrayWithGeneric = <t>(value: t) => {
    return [value]
}
const arrString = createArrayWithGeneric("Apple")
const arrNumber = createArrayWithGeneric(1)
const arrObject = createArrayWithGeneric({
    id: 1,
    name: 'hasim'
})

// const createArrayWithTouple = (param1: string, param2: number) => [
//     param2,
//     param1
// ];
const crateArrayGeneric = <t,x>(param:t,param2:x) => [param,param2]

const addStudentCourse = <T>(studentInfo:T)=>{
    return {
        ...studentInfo
    }
}
const student1= {
    id:123
}
const student2= {
    id:123,
    car:'volvo'
}
const result = addStudentCourse(student1)


