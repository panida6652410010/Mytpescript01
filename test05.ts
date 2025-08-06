//3. no parameter has return
function funC() : string {
    console.log('Woo.....')
    return 'I love you....'
}

//4. have parameters has return
function funD(n1 : number, n2: number , n3: number) : number {
    return n1 + n2 + n3;
}

console.log(funC())
let result : number = funD(10, 20, 30)
console.log(result)

