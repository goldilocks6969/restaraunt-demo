export default function Menu() {

    const menuData = {
        starters: [
            { name: "Crispy Vegetable Spring Rolls", description: "Golden fried rolls with sweet chili sauce", price: "₹180" },
            { name: "Paneer Tikka", description: "Marinated cottage cheese grilled to perfection", price: "₹220" },
            { name: "Chicken Satay", description: "Grilled chicken skewers with peanut sauce", price: "₹280" },
            { name: "Fish Fingers", description: "Crispy fried fish with tartar sauce", price: "₹320" },
            { name: "Garlic Bread", description: "Toasted bread with butter and garlic", price: "₹120" },
            { name: "Corn Cheese Balls", description: "Crispy corn and cheese croquettes", price: "₹160" }
        ],

        mains: [
            { name: "Butter Chicken", description: "Tender chicken in rich tomato cream sauce", price: "₹340" },
            { name: "Chicken Biryani", description: "Fragrant basmati rice with spiced chicken", price: "₹320" },
            { name: "Paneer Butter Masala", description: "Cottage cheese in creamy tomato gravy", price: "₹280" },
            { name: "Veg Dum Biryani", description: "Aromatic rice with mixed vegetables", price: "₹260" },
            { name: "Grilled Fish", description: "Fresh fish with lemon butter sauce", price: "₹420" },
            { name: "Mutton Rogan Josh", description: "Slow-cooked mutton in aromatic spices", price: "₹380" },
            { name: "Dal Makhani", description: "Black lentils in creamy tomato gravy", price: "₹220" },
            { name: "Hakka Noodles", description: "Stir-fried noodles with vegetables", price: "₹200" }
        ],

        rice_breads: [
            { name: "Naan", description: "Soft Indian bread baked in tandoor", price: "₹40" },
            { name: "Garlic Naan", description: "Naan topped with garlic and butter", price: "₹60" },
            { name: "Butter Naan", description: "Naan brushed with butter", price: "₹50" },
            { name: "Tandoori Roti", description: "Whole wheat bread from tandoor", price: "₹30" },
            { name: "Steamed Rice", description: "Fluffy basmati rice", price: "₹120" },
            { name: "Jeera Rice", description: "Cumin flavored rice", price: "₹160" }
        ],

        desserts: [
            { name: "Gulab Jamun", description: "Soft milk dumplings in sugar syrup", price: "₹100" },
            { name: "Chocolate Brownie", description: "Warm brownie with vanilla ice cream", price: "₹180" },
            { name: "Ice Cream (3 scoops)", description: "Choice of vanilla, chocolate, or strawberry", price: "₹140" },
            { name: "Fruit Salad", description: "Fresh seasonal fruits", price: "₹120" }
        ],

        beverages: [
            { name: "Fresh Lime Soda", description: "Sweet or salt", price: "₹80" },
            { name: "Mango Lassi", description: "Sweet yogurt drink with mango", price: "₹120" },
            { name: "Cold Coffee", description: "Iced coffee with milk", price: "₹140" },
            { name: "Fresh Fruit Juice", description: "Orange, watermelon, or pineapple", price: "₹100" },
            { name: "Masala Chai", description: "Indian spiced tea", price: "₹40" },
            { name: "Filter Coffee", description: "South Indian style coffee", price: "₹60" },
            { name: "Soft Drinks", description: "Coke, Sprite, Fanta", price: "₹60" },
            { name: "Mineral Water", description: "500ml or 1L", price: "₹20/₹40" }
        ],

        shakes: [
            { name: "Chocolate Shake", description: "Thick chocolate milkshake", price: "₹160" },
            { name: "Vanilla Shake", description: "Creamy vanilla milkshake", price: "₹140" },
            { name: "Strawberry Shake", description: "Fresh strawberry milkshake", price: "₹160" },
            { name: "Oreo Shake", description: "Cookies and cream shake", price: "₹180" },
            { name: "Mango Shake", description: "Seasonal mango shake", price: "₹160" }
        ]
    };

    return (
        <section className="py-16 md:py-24 bg-cream" id="menu">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <h2 className="text-3xl md:text-4xl font-playfair text-charcoal text-center mb-12">
                    Our Menu
                </h2>

                <div className="space-y-12">
                    {Object.entries(menuData).map(([category, items]) => (
                        <div key={category} className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                            <h3 className="text-2xl font-playfair text-terracotta mb-6 capitalize border-b-2 border-terracotta/20 pb-3">
                                {category.replace('_', ' & ')}
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {items.map((item, i) => (
                                    <div key={i} className="group pb-4 border-b border-gray-100 last:border-0">
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <h4 className="font-semibold text-base md:text-lg group-hover:text-terracotta transition-colors flex-1">
                                                {item.name}
                                            </h4>
                                            <span className="text-terracotta font-semibold text-lg whitespace-nowrap">
                                                {item.price}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
