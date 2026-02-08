import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Like extends Model {
    id;
    userId;
    productId;
}
Like.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    sequelize,
    tableName: "likes",
    timestamps: true,
});
//# sourceMappingURL=like.model.js.map