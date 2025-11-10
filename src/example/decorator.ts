function logger<T extends new (...args: any)=> any >(target: T , ctx: ClassDecoratorContext ){
    console.log('logger decorator called');
    console.log(target);
    console.log(ctx);

    return class extends target{
        age = 32;
    }
}

@logger
class Person {
    name = 'Max';
    greet(){
        console.log('Greeting');
    }
}

const max = new Person();
console.log(max);