import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";

export class Like extends Model {
  public id!: number;
  public userId!: number;
  public productId!: number;
}

Like.init(
  {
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
  },
  {
    sequelize,
    tableName: "Likes", 
    timestamps: true,
  }
);