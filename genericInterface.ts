interface Developer<T, C = null> {
    name: string;
    salary: number;
    device: {
        brand: string;
        model: string;
        realeseYear: string;
    }
    smartWatch: T,
    bike?:C
}
const poorDeveloper: Developer<{
    heartRate: string,
    stopWatch: boolean
},{model:number}> = {
    name: 'me prre',
    salary: 20,
    device: {
        model: 'lenevo',
        brand: 'car',
        realeseYear: "100",
    },
    smartWatch: {
        heartRate: "200",
        stopWatch: true
    },
    bike:{
        model:5
    }
}

interface Applewatch {
    heartRate: string,
    callSupport: boolean;
    calculator: boolean
}
const RichDeveloper: Developer<Applewatch> = {
    name: 'me prre',
    salary: 20,
    device: {
        model: 'lenevo',
        brand: 'car',
        realeseYear: "100",
    },
    smartWatch: {
        heartRate: "200",
        callSupport: true,
        calculator: true
    },
    bike:null
}