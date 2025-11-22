// key of
type RichPepleCar = {
    car: string,
    bike: string,
    cng: string
}

type MyVehicle = "bike" | "car" | "cng"
type MyVehicle2 = keyof RichPepleCar

// const myVehicle:MyVehicle = 'car'
const myVehicle: MyVehicle2 = 'car'

type User = {

    id: number
    name: string
    address: {
        city: string;
    };

}

const user:User = {
    id: 222,
    name: "mezba",
    address: {
        city: "cts"
    },
}
const myId = user["id"

]
const nyName = user["name"]
const myaddress = user["address"]

// const getProperType = (obj: User, key: keyof User) => {
//     return obj[key];
// }
const getProperType = <x>(obj: x, key: keyof x) => {
    return obj[key];
}
const result = getProperType(user, "id")

const product = {
    brand:"hp",
}
const result2 =  getProperType(product, "brand")