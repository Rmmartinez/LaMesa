const products = [

{ title: 'Catan', isFruit: false, id: 1 },

{ title: 'TEG', isFruit: false, id: 2 },

{ title: 'Monopoly', isFruit: true, id: 3 },

];

export default function ShoppingList() {

const listItems = products.map(product =>

<li key={product.id} >

{product.title}

</li>

);

return <ul>{listItems}</ul>;

}