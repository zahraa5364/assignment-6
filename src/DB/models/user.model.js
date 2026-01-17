import { Sequelize , DataTypes} from "sequelize";
import {sequelize} from "../connectionDB.js";

export const User = sequelize.define("user", {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: { msg: "invalid email" },
        validate: { 
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be greater than 6 characters");
           }
         }
       }
    },
    role: {
        type: DataTypes.ENUM("user", "admin"),
        defaultValue: "user",
    }
},
{
    hooks: {
      beforeCreate: (user) => {
        if (user.name.length <= 2) {
          throw new Error("Name must be greater than 2 characters");
        }
      },
    },
  }
)

export default User