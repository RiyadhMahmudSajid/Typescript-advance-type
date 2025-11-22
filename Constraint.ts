// const addStudentCourses = <T extends {id:number,name:string}>(studentInfo: T) => {
// ja lagbei 

type stude = { id: number, name: string }

const addStudentCourses = <T extends stude>(studentInfo: T) => {
    return {
        ...studentInfo
    }
}
const student4 = {
    id: 123
}
const student5 = {
    id: 123,
    name: 'tah',
    car: 'volvo'
}
const results = addStudentCourses(student5)