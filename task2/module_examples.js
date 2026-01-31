// Example1: Basic Module Pattern using IIFE

const counterModule = (function () {
    let count = 0;

    return {
        increment(){
            count++;
        },
        getCount(){
            return count;
        }
    };
})();

counterModule.increment();
console.log(counterModule.getCount());

// Example2: Module Pattern with private variables
const userModule = (function() {
    const privateName = "Student";

    function getName(){
        return privateName;
    }

    return {
        showName(){
            console.log(getName());
        }
    };
})();

userModule.showName();