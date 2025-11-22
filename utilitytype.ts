type Product = {
    id: number;
    name: string;
    price: string;
    stock: number;
    color?: string;
}
// type ProductsSummary = {
//     id:number;
//     name:string;
//     price:string
// }

type ProductsSummary = Pick<Product, "id" | "name">

type ProductwithoutStock = Omit<Product, "stock" | "color">


type Productwithcolor = Required<Product>

const product: Productwithcolor = {
    id: 123,
    name: "l",
    price: "j",
    stock: 1,
    color: 'kjnkjn'
}
type ProductwithOptional = Partial<Product>
type ProductwithRead = Readonly<Product>

const empty:Record<string,unknown> = {}
//bam pas always string and dan pas unknows mane jekono kisu hote pare
const product1 = {
    id: 123,
    name: "l",
    price: "j",
}
