//Function มี 4 ประเภท
// 1. no parameters no return
function funA() {
    console.log('Hello...')
}
// 2. have parameters no return
function funB(param1: number, param2: string){
    console.log(param1 )
    console.log(param2 )
}

funA()
funA()
funB(100, 'Wow wow wow')//arguments
funA()
//funB(100,200) Error