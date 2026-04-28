function greetUser(userName: string): string {
    return `Hello, ${userName}! TypeScript is working perfectly.`;
}

const userName: string = "Vaani";

const message: string = greetUser(userName);

console.log(message);