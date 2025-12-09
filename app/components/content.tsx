interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "BANANA",
    category: "Fruit",
    price: 9.99,
    image: "https://blog-images-1.pharmeasy.in/blog/production/wp-content/uploads/2021/01/30152155/shutterstock_518328943-1.jpg",
  },
  {
    id: 2,
    name: "ORANGE",
    category: "Fruit",
    price: 9.99,
    image: "https://laboiteagrains.com/cdn/shop/files/shutterstock_1840946851.jpg?v=1712688692&width=1920",
  },
  {
    id: 3,
    name: "BERRY",
    category: "Fruit",
    price: 9.99,
    image: "https://img.freepik.com/free-photo/fresh-assortment-berries-bowl-background_123827-30984.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: 4,
    name: "KIWI",
    category: "Fruit",
    price: 9.99,
    image: "https://5.imimg.com/data5/SELLER/Default/2020/10/IX/SM/EG/29124303/kivi.jpg",
  },
  {
    id: 5,
    name: "MANGO",
    category: "Fruit",
    price: 9.99,
    image: "https://www.biovie.fr/img/cms/histoire-origine-mangue.png",
  },
  {
    id: 6,
    name: "MELON",
    category: "Fruit",
    price: 9.99,
    image: "https://www.panahmerah.id/uploads/ngc_master_item_images/63f8814b2b690_20230224162011-1.jpg",
  },
];

export default function Content() {
  return (
    <div className="w-full bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600">
            Discover our latest collection of premium products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Category */}
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                  {product.category}
                </span>

                {/* Product Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                  <span className="text-2xl font-bold text-blue-600">
                    ${product.price.toFixed(2)}
                  </span>
                  <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
