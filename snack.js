// Snack 1 
function sum(num1, num2){
    return num1 + num2;
}

const sumAnon = function (num1, num2){
    return num1 + num2;
}

const sumArrow = (num1, num2)=>{
    return num1 + num2;
}
// console.log(sumArrow(1,4))

// Snack 2
const quadratic = num => num ** 2;
// console.log(quadratic(5));

// Snack 3
function doOperation(num1, num2, callbackOp){
    callbackOp(num1, num2)
}
// console.log(doOperation(5,4,sum))

// Snack 4
function createTimer(timeMs){
    return setTimeout(() => {
        console.log('Tempo Scaduto!')
    }, timeMs);
}
const timer2Sec = createTimer(2000)
// timer2Sec()

// Snack 5
function stampeverySec(message){
    return setInterval(()=>{
        console.log(message)
    },1000)
}
// stampeverySec("ciao")

// Snack 6
function createAutomaticCounter(interval){
    let counter = 0;
    return ()=>{
        setInterval(()=>{
            counter++;
            console.log(counter)
        },interval)
    }
}
const countEvery2Sec = createAutomaticCounter(2000)
// count2Sec()

// Snack 7
function startAndStop(startTime,stopTime,message){
    const interval = setInterval(() => {
        console.log(message)
    }, startTime);

    setTimeout(() => {
        clearInterval(interval)
        console.log("stop timer")
    }, stopTime);
}
// startAndStop(1000, 10000, 'ciao')

// Snack 8
function countDown(numb){
    let counter = numb;
    const interval = setInterval(() => {
        console.log(counter)
        counter--;
    }, 1000);

    setTimeout(() => {
        clearInterval(interval)
        console.log("tempo scaduto")
    }, (numb+1)*1000);
}
// countDown(5)

// Snack 9
function sequenceOperations(operationArr, timeInterval) {
    let index = 0; 

    const interval = setInterval(() => {
    if (index >= operationArr.length) {
        clearInterval(interval); 
        return;
    }
    const currentOperation = operationArr[index];
    currentOperation();
    index++;
    }, timeInterval);
}

// sequenceOperations([
//     () => console.log("Operazione 1"),
//     () => console.log("Operazione 2"),
//     () => console.log("Operazione 3")
// ], 2000);

// Snack 10
function createThrottler(callback, limitTime){
    let lastExe = 0;
    return function(){
        const now = Date.now();
        if (now - lastExe >= limitTime) {
            console.log(`funzione eseguita dopo ${now - lastExe} ms`);
            lastExe = now;
            callback()
        }
        else{
            console.log(`funzione ignorata passati solo ${now - lastExe} ms`);
        }
    }
}
const throttledLog = createThrottler(() => console.log("Eseguito!"), 2000);
// throttledLog(); // ✅ "Eseguito!"
// throttledLog(); // ❌ Ignorato (chiamato troppo presto)
// setTimeout(throttledLog, 2500); // ✅ "Eseguito!" (dopo 2.5 secondi)



