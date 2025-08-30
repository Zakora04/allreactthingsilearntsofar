import Card from "../assets/Card";

const cardData = [
  {
    productId: 1,
    productName: "Water Bottle",
    price: "15.75",
    inStock: "true",
    category: "Home Goods",
  },
  {
    productId: 2,
    productName: "Laptop Stand",
    price: "45.00",
    inStock: "true",
    category: "Office",
  },
  {
    productId: 3,
    productName: "USB-C Hub",
    price: "32.50",
    inStock: "true",
    category: "Electronics",
  },
  {
    productId: 4,
    productName: "Desk Lamp",
    price: "55.00",
    inStock: "false",
    category: "Office",
  },
  {
    productId: 5,
    productName: "Headphones",
    price: "199.99",
    inStock: "true",
    category: "Electronics",
  },
  {
    productId: 7,
    productName: "Notebook",
    price: " 6.25",
    inStock: "true",
    category: "Office",
  },
  {
    productId: 8,
    productName: "Smart Watch",
    price: "250.00",
    inStock: "true",
    category: "Wearables",
  },
];

const CardMap = () => {
  return (
    <div>
      {cardData.map((item) => (
        <div key={item.productId}>
          <Card
            description={item.productName}
            icon={item.price}
            duration={item.inStock}
            buttoncontent={item.category}
          ></Card>
        </div>
      ))}
    </div>
  );
};

export default CardMap;
