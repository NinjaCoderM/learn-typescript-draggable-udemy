function LogField(target: any, context: ClassFieldDecoratorContext) {
    const fieldName = String(context.name);

    // Optional: Initialisierungslogik
    return function (initialValue: any) {
        console.log(`📦 Initialisiere Feld '${fieldName}' mit Wert:`, initialValue);
        return initialValue; // hier kann man den Wert verändern, wenn gewünscht
    };
}

class Example {
    @LogField
    message = "Hello, Decorators!";

    @LogField
    count = 42;

    show() {
        console.log(`${this.message} (${this.count})`);
    }
}

const ex = new Example();
ex.show();