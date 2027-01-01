# JavaScript Functions: Normal, Function Expression, and Arrow Functions

## 1. What is a function?

A **function** is a reusable block of code that performs a particular task.

```javascript
function greet() {
    console.log("Hello!");
}

greet();
```

**Output:**
```text
Hello!
```

---

## 2. Three common ways to create functions

### A. Function Declaration (Normal Function)

A function declaration uses the `function` keyword followed by a function name.

```javascript
function validateStatusCode(status) {
    if (status >= 200 && status < 300) {
        console.log("Request is successful");
    } else {
        console.log("Request failed");
    }
}

validateStatusCode(203);
```

**Output:**
```text
Request is successful
```

**Key points:**
- It has a function name.
- It can be called before its declaration because function declarations are hoisted.
- It has its own `this` value, depending on how it is called.
- It can be used as a constructor with `new` (when defined as a regular constructable function).

### B. Function Expression

A function expression stores a function in a variable.

```javascript
const validateStatusCodeExpression = function (status) {
    if (status >= 200 && status < 300) {
        console.log("Request is successful");
    } else {
        console.log("Request failed");
    }
};

validateStatusCodeExpression(203);
```

**Output:**
```text
Request is successful
```

**Key points:**
- The function is assigned to a variable.
- The function itself can be anonymous or named.
- A `const` or `let` function expression cannot be accessed before its variable is initialized.
- A regular function expression has its own `this` value, depending on how it is called.

### C. Arrow Function

An arrow function uses the `=>` syntax. It is a concise way to write a function.

```javascript
const validateStatusCodeArrow = (status) => {
    if (status >= 200 && status < 300) {
        return "Request is successful";
    }

    return "Request failed";
};

console.log(validateStatusCodeArrow(204));
```

**Output:**
```text
Request is successful
```

**Shorter arrow function using a ternary operator:**

```javascript
const validateStatusCodeArrow = (status) =>
    status >= 200 && status < 300
        ? "Request is successful"
        : "Request failed";

console.log(validateStatusCodeArrow(204));
```

**Key points:**
- Uses the `=>` symbol.
- Does not have its own `this`; it inherits `this` from the surrounding scope.
- Does not have its own `arguments` object.
- Cannot be used as a constructor with `new`.
- Commonly used for callbacks and short functions.

---

## 3. Comparison table

| Feature | Function Declaration | Function Expression | Arrow Function |
|---|---|---|---|
| Syntax | `function greet() {}` | `const greet = function() {}` | `const greet = () => {}` |
| Function name | Required in a declaration | Can be named or anonymous | Usually assigned to a variable |
| Hoisting | Function declaration is hoisted | Variable follows `let`/`const` rules | Variable follows `let`/`const` rules |
| Own `this` | Yes | Yes, for regular functions | No; inherits from surrounding scope |
| Own `arguments` | Yes | Yes, for regular functions | No |
| Can use `new` | Yes, for regular functions | Yes, for regular function expressions | No |
| Return value | Can return a value | Can return a value | Can return a value |

> **Note:** Function expressions can also be named. For example: `const greet = function sayHello() {};`

---

## 4. `console.log()` vs `return`

These two are not the same.

### Using `console.log()`

`console.log()` displays a value in the console. It does not return that value from the function.

```javascript
function add(a, b) {
    console.log(a + b);
}

const result = add(10, 20);
console.log(result);
```

**Output:**
```text
30
undefined
```

The function prints `30`, but because it has no `return` statement, its return value is `undefined`.

### Using `return`

`return` sends a value back to the place where the function was called.

```javascript
function add(a, b) {
    return a + b;
}

const result = add(10, 20);
console.log(result);
```

**Output:**
```text
30
```

You can store the returned value, reuse it, or pass it to another function.

---

## 5. Important note about HTTP status codes

HTTP status codes from **200 to 299** indicate successful responses.

Use:

```javascript
status >= 200 && status < 300
```

Avoid:

```javascript
status >= 200 && status <= 300
```

The second condition includes status code `300`, which is a redirection status—not a 2xx success status.

---

## 6. Which function should you use?

| Situation | Recommended choice |
|---|---|
| A reusable standalone function | Function declaration |
| Assigning a function to a variable | Function expression |
| Short callback or array method | Arrow function |
| Playwright helper function | Either declaration or arrow function |
| Playwright Page Object Model class method | Class method syntax |

### Example: Arrow function as a callback

```javascript
const statusCodes = [200, 201, 404, 500];

const successfulCodes = statusCodes.filter(
    (status) => status >= 200 && status < 300
);

console.log(successfulCodes);
```

**Output:**
```text
[200, 201]
```

---

## 7. Example related to Playwright Page Object Model

In a Page Object Model (POM), page actions are commonly grouped inside a class.

```javascript
class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = page.locator("#username");
        this.password = page.locator("#password");
        this.loginButton = page.locator("#login");
    }

    async login(user, pass) {
        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginButton.click();
    }
}
```

Here:
- `LoginPage` is a class.
- `page` is passed into the constructor.
- `this.page` stores the Playwright page object.
- `username`, `password`, and `loginButton` are properties.
- `login()` is a class method.
- `async` allows the method to use `await` for asynchronous Playwright actions.

---

## 8. Recommended next topics

To prepare for Playwright with JavaScript, learn these topics next:

1. Synchronous vs asynchronous JavaScript
2. Promises
3. `async` and `await`
4. Callbacks
5. Array methods such as `map()`, `filter()`, and `forEach()`
6. Classes, objects, constructors, and `this`
7. Modules: `import` and `export`
