# JavaScript: Comparison of `var`, `let`, and `const`

## 1. Comparison Table

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function-scoped | Block-scoped | Block-scoped |
| Reassignment | Allowed | Allowed | Not allowed |
| Redeclaration | Allowed in same scope | Not allowed in same scope | Not allowed in same scope |
| Initialization during declaration | Optional | Optional | Mandatory |
| Hoisting | Yes | Yes | Yes |
| Default initialization during hoisting | `undefined` | Uninitialized | Uninitialized |
| Access before declaration | Returns `undefined` (within scope) | ReferenceError | ReferenceError |
| Temporal Dead Zone (TDZ) | No | Yes | Yes |
| Introduced in JavaScript | ES1 | ES6 (2015) | ES6 (2015) |

## 2. var Example

- Can be redeclared.
- Can be reassigned.
- Has function scope.

```javascript
var age = 25;

var age = 30; // Redeclaration allowed

age = 35; // Reassignment allowed

console.log(age);

// Output: 35
```

## 3. let Example

- Cannot be redeclared in the same scope.
- Can be reassigned.
- Has block scope.

```javascript
let age = 25;

// let age = 30; // SyntaxError

age = 35; // Reassignment allowed

console.log(age);

// Output: 35
```

## 4. const Example

- Cannot be redeclared in the same scope.
- Cannot be reassigned.
- Must be initialized during declaration.
- Has block scope.

```javascript
const age = 25;

// age = 30; // TypeError

console.log(age);

// Output: 25
```

## 5. Difference Between Function Scope and Block Scope

### Function Scope (var)

A variable declared with `var` inside a function is accessible throughout that function.

```javascript
function test() {
    if (true) {
        var a = 10;
    }

    console.log(a);
}

test();

// Output: 10
```

### Block Scope (let and const)

Variables declared with `let` and `const` inside a block are accessible only within that block.

```javascript
{
    let a = 10;
    const b = 20;
}

console.log(a); // ReferenceError
console.log(b); // ReferenceError
```

## 6. Hoisting Comparison

### var

```javascript
console.log(a);

var a = 10;

// Output: undefined
```

### let

```javascript
console.log(a);

let a = 10;

// Output: ReferenceError
```

### const

```javascript
console.log(a);

const a = 10;

// Output: ReferenceError
```

## 7. Important Note About const

A `const` variable cannot be reassigned, but objects and arrays declared with `const` can still have their contents modified.

```javascript
const person = {
    name: "Sumit"
};

person.name = "Rahul"; // Allowed

console.log(person.name);

// Output: Rahul
```

## 8. Best Practices

- Prefer `const` when reassignment is not required.
- Use `let` when the value needs to change.
- Avoid `var` in modern JavaScript unless its function-scoped behaviour is specifically needed.
- Always initialize `const` during declaration.

## 9. Quick Revision

| Keyword | Scope | Reassignment | Redeclaration |
|---|---|---|---|
| var | Function | Yes | Yes |
| let | Block | Yes | No |
| const | Block | No | No |

**Remember:**
- `var` = Function Scope
- `let` = Block Scope + Reassignment
- `const` = Block Scope + No Reassignment