# JavaScript: Literals, Identifiers, and Keywords

## 1. Literals

### What is a literal?
A **literal** is a value written directly in JavaScript code. It represents the value itself, not a name.

### Rules and examples

- **String literals**
  - Write text inside single quotes (`' '`), double quotes (`" "`), or backticks (`` ` ` ``).
  - The opening and closing quote must match.
  - Examples:
    ```javascript
    let firstName = 'Sumit';
    let city = "Pune";
    let message = `Hello, Sumit`;
    ```

- **Number literals**
  - Can be whole numbers or decimal numbers.
  - Examples:
    ```javascript
    let age = 25;
    let price = 99.50;
    let negativeNumber = -10;
    ```

- **Boolean literals**
  - Only two Boolean literal values exist: `true` and `false`.
  - They are written without quotation marks.
  - Examples:
    ```javascript
    let isLoggedIn = true;
    let isAvailable = false;
    ```

- **Null literal**
  - `null` represents an intentional absence of a value.
  - It is written without quotation marks.
  - Example:
    ```javascript
    let selectedValue = null;
    ```

- **Array literals**
  - Use square brackets (`[]`).
  - Separate array elements with commas.
  - Example:
    ```javascript
    let fruits = ['Apple', 'Mango', 'Banana'];
    ```

- **Object literals**
  - Use curly braces (`{}`).
  - Write properties as key-value pairs, separated by commas.
  - Example:
    ```javascript
    let person = {
        name: 'Sumit',
        age: 25
    };
    ```

- **BigInt literals**
  - Add `n` to the end of an integer.
  - Example:
    ```javascript
    let bigNumber = 12345678901234567890n;
    ```

- **Regular expression literals**
  - Write the pattern between forward slashes (`/ /`).
  - Example:
    ```javascript
    let pattern = /hello/i;
    ```

---

## 2. Identifiers

### What is an identifier?
An **identifier** is a name used for a JavaScript variable, function, class, or other named item.

### Rules

- Can contain letters (`A-Z` and `a-z`).
- Can contain digits (`0-9`), but cannot start with a digit.
- Can contain underscores (`_`).
- Can contain dollar signs (`$`).
- Can start with a letter, underscore (`_`), or dollar sign (`$`).
- Cannot contain spaces.
- Cannot contain hyphens (`-`) or most other punctuation characters.
- Cannot be a reserved keyword, such as `if`, `class`, or `return`.
- Identifiers are case-sensitive. For example, `age`, `Age`, and `AGE` are different identifiers.
- Unicode letters are also allowed.

### Valid identifier examples

```javascript
let userName = 'Sumit';
let age2 = 25;
let _count = 10;
let $price = 500;
let first_name = 'Sumit';
```

### Invalid identifier examples

```javascript
// let 2age = 25;       // Cannot start with a digit
// let user name = '';  // Cannot contain a space
// let first-name = ''; // Hyphen is not allowed
// let if = 10;         // 'if' is a reserved keyword
```

---

## 3. Keywords

### What is a keyword?
A **keyword** is a reserved word in JavaScript that has a predefined meaning in the language.

### Rules

- Keywords have special meanings in JavaScript.
- Do not use reserved keywords as variable, function, or class names.
- Keywords are case-sensitive. For example, `if` is a keyword, but `IF` is not the same keyword.
- Use keywords only according to JavaScript syntax.
- Some words are reserved for future use or have special restrictions.
- Some words have special meaning only in particular contexts.

### Common JavaScript keywords

| Purpose | Keywords |
|---|---|
| Variable declarations | `let`, `const`, `var` |
| Conditions | `if`, `else`, `switch`, `case`, `default` |
| Loops | `for`, `while`, `do`, `break`, `continue` |
| Functions | `function`, `return` |
| Classes and objects | `class`, `extends`, `super`, `new`, `this` |
| Error handling | `try`, `catch`, `finally`, `throw` |
| Type and property operations | `typeof`, `instanceof`, `in`, `delete` |
| Other | `import`, `export`, `await`, `yield`, `void` |

### Example

```javascript
const age = 25;

if (age >= 18) {
    console.log('Adult');
} else {
    console.log('Minor');
}
```

In this example:
- `const`, `if`, and `else` are keywords.
- `age` is an identifier.
- `25`, `18`, `'Adult'`, and `'Minor'` are literals.

---

## 4. Quick Difference

| Term | Meaning | Examples |
|---|---|---|
| Literal | A value written directly in code | `25`, `'Hello'`, `true`, `null` |
| Identifier | A name given to a program element | `age`, `userName`, `getTotal` |
| Keyword | A reserved word with a predefined meaning | `let`, `const`, `if`, `return` |




## 5. Difference between Identifier and Variable 

variable is a storage location for a value, whereas an identifier is the name used to identify that variable.