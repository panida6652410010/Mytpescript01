//Data Type (numder string boolean array object)
let data1: number
data1 = 20

let data2: string
data2 = 'aaa'
data2 = 'bbb'
data2 = 'ccc'

let data3: boolean
data3 = true
data3 = false

let data4: string[] = []
data4[0] = 'xxx'
data4[1] = 'yyy'
data4[2] = 'zzz'
//data3[3] = 5555 Error

let data5: (string | number | boolean)[] = []
data5[0] = 'Hello...'
data5[1] = 111
data5[2] = 222
data5[3] = 333
data5[4] = 'Hi...'
data5[4] = true // Error, boolean not allowed

let data6 : number[] = [10, 20, 30, 40, 50]

let data7 : {
    name : string,
    age : number,
    salary : number
}

data7= {
    name : 'Somchai',
    age : 25,
    salary : 15000.00,
}

console.log(data7.name)
console.log(data7.age)
console.log(data7.salary)