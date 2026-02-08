import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Product extends Model {
}
Product.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    image: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    attributes: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
    },
}, {
    sequelize,
    tableName: "Products",
    timestamps: true,
});
//# sourceMappingURL=product.model.js.map