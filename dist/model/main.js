import { Category } from "./category.model.js";
import { Like } from "./like.model.js";
import { Order } from "./order.model.js";
import { Product } from "./product.model.js";
import { Profile } from "./profile.model.js";
// --- BOG'LIQLIKLAR (ASSOCIATIONS) ---
// 1. Category <-> Product
Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });
// 2. Profile <-> Order
Profile.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(Profile, { foreignKey: 'userId' });
// 3. Product <-> Order
Product.hasMany(Order, { foreignKey: 'productId' });
Order.belongsTo(Product, { foreignKey: 'productId' });
// 4. Profile <-> Like
Profile.hasMany(Like, { foreignKey: 'userId' });
Like.belongsTo(Profile, { foreignKey: 'userId' });
// 5. Product <-> Like
Product.hasMany(Like, { foreignKey: 'productId' });
Like.belongsTo(Product, { foreignKey: 'productId' });
// HAMMA MODELLARNI SHU YERDAN EKSPORT QILAMIZ
export { Profile, Product, Order, Like, Category };
//# sourceMappingURL=main.js.map