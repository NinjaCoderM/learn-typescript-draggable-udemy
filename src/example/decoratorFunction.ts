function log(
    value: any,
    context: ClassMethodDecoratorContext
) {
    const originalMethod = value;

    function replacementMethod(this: any, ...args: any[]) {
        console.log(`➡️ ${String(context.name)}(${args.join(", ")})`);
        const result = originalMethod.apply(this, args);
        console.log(`⬅️ Result: ${result}`);
        return result;
    }

    return replacementMethod;
}

class Calculator {
    @log
    add(a: number, b: number): number {
        return a + b;
    }

    @log
    multiply(a: number, b: number): number {
        return a * b;
    }
}

const calc = new Calculator();
calc.add(3, 5);
calc.multiply(4, 7);