import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Category extends Model {
}
Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    attributes: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
    },
}, {
    tableName: "Category",
    timestamps: true,
    sequelize,
});
//# sourceMappingURL=category.model.js.map