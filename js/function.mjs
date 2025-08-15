// 1-masala

export const yosh = function () {
   let age= prompt("yoshingizni kiriting");
    console.log( "sizning yoshingiz", age, "da" );
}

// 2-masala

export function qoshish () {
let son1= +prompt ("1-raqam kiriting")
let son2= +prompt ("2-raqam kiriting")
let javobi= son1+son2;
console.log("siz yozgan sonni javobi", javobi);
}

// 3-masala

export function ism1 () {
    let name = prompt ("ism kiriting")
    console.log("salom", name);   
}

// 4-masala

export function ism_familiya () {
    let ism=prompt("ismingizni kiriting");
    let familiya=prompt("familiyayizni kiriting");
    let qoshish= ism+ " " +familiya;
    console.log("toliq ism familiyangiz", qoshish ); 
}

// 5-masala

export function hisoblaymiz() {
    let uzunligi = +prompt("Tortburchakning uzunligini kiriting")
    let eni = +prompt("Tortburchakning enini kiriting");
    let javob = 2 * (uzunligi + eni);
    console.log("javobi", javob)
}

// 6-masala

export function uchburchak () {
    let a = +prompt("uchburchakni a tarafini kiriting")
    let b = +prompt("uchburchakni b tarafini kiriting")
    let c = +prompt("uchburchakni c tarafini kiriting")
    let qoshish = a+b+c ;
    console.log("javobi", qoshish);
}

// 7-masala

export function kvadrat () {
    let raqam = +prompt("raqam kiriting kvadratini hisoblab beraman")
    let kopaytirish=  raqam * raqam ;
    console.log("javobi", kopaytirish);
}

// 8-masala

export function hayvon () {
    let hayvon_nomi = prompt ("hayvon nomini yozing")
    let yoshi = prompt ("endi esa yoshini yozing")
    let javobi= hayvon_nomi + " " + yoshi ;
    console.log("bu", javobi, "yoshda");
}

// 9-masala

export function salom1 () {
    console.log("salom dunyo");
}


// 10-masala

export function ism () {
    let ism1 = prompt ( "1-ismni yozing" );
    let ism2 = prompt ( "2-ismni yozing" );
    let ism3 = prompt ( "3-ismni yozing" );
    let ism4 = prompt ( "4-ismni yozing" );
    let ism5 = prompt ( "5-ismni yozing" );
    console.log(ism1);
    console.log(ism2);
    console.log(ism3);
    console.log(ism4);
    console.log(ism5);
}