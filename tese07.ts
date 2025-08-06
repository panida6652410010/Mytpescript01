//Function: Options Parameters 
// คือ Parameters ที่รับค่า Arguments ให้ได้หรือไม่ก็ได้
function fun01(n1: number, n2: number, n3?: number) {
    if(typeof n3 != 'undefined') {
        console.log(n1 + n2 + n3)
    }else {
        console.log(n1 + n2)
    }
}

fun01(10, 20 , 30)
fun01(10, 20,) 

//Function: Default Parameters
function fun02(n1: number, n2: number, n3: number = 100) {
    console.log(n1 + n2 + n3)
}
fun01(10, 20, 30)
fun02(10, 20) 