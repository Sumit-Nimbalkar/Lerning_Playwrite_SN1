/* Why is this impure?
- It modifies the external variable total.
- Its output depends on external state.
- The same argument produces different outputs. */

let total = 100;

function addAmount(amount) {
    total = total + amount;
    return total;
}

console.log(addAmount(50)); // 150
console.log(addAmount(50)); // 200