//step 1
const Area = function rectangleArea(width, height){
    return width*height;
}
console.log(Area(10,4))

//step 2
const rectangleAreaArrow = (width, height) => {
    return width*height;
}
console.log(rectangleAreaArrow(10,4))


//step 3
const cart = [
  { product: { name: "Notebook", price: 25000 }, qty: 2 },
  { product: { name: "Pen", price: 5000 }, qty: 6 },
  { product: { name: "Bag", price: 150000 }, qty: 1 },
];

function calcSubtotals(cart) {
  return cart.map(({ product: { name, price }, qty }) => ({
    name,
    subtotal: price * qty
  }));
}
console.log(calcSubtotals(cart));

//step 4
const newItem = {
  product: { name: "Sticker", price: 2000 },
  qty: 10
};

function addItem(cart, newItem){
    return [...cart, newItem]
}

const updatedCart = addItem(cart, newItem)
console.log(updatedCart)

//step 5
function cartCalculator(cart) {
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    
    if (typeof item.qty !== 'number') {
      throw new Error(`Item at index ${i} (${item.product.name}): qty must be a number`);
    }
    if (item.qty <= 0) {
      throw new Error(`Item at index ${i} (${item.product.name}): qty must be greater than 0`);
    }
    
    if (typeof item.product.price !== 'number') {
      throw new Error(`Item at index ${i} (${item.product.name}): price must be a number`);
    }
    if (item.product.price < 0) {
      throw new Error(`Item at index ${i} (${item.product.name}): price must be greater than or equal to 0`);
    }
  }
  
  const items = calcSubtotals(cart);
  
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0);
  
  return {
    labelArea: Area(10, 4),
    items,
    totalQty,
    totalPrice
  };
}

console.log(cartCalculator(addItem(cart, newItem)));