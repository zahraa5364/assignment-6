import { User } from "../../DB/models/user.model.js";

export const createUser = async (req,res,next) => {
    try{
        const { name, email, password, role } = req.body;

        const exist = await User.findOne({ where: { email } });
        if (exist) return res.status(400).json({ message: "Email already exists" });

        const user = User.build({ name, email, password, role });
        await user.save();
        return res.status(200).json({message:"done" , user })
    }
    catch(error) {
        return res.status(400).json({message:"error" , error })
    }
};

export const updateUser = async (req, res,next) => {
    try {
        const { id } = req.params;
        await User.upsert(req.body, { validate: false });
        res.json({ message: "updated" });
    } catch (error) {
    res.status(400).json({ message: "error",error });
  }
};

export const getByEmail = async (req, res,next) => {
    const user = await User.findOne({ where: { email: req.query.email } });
    res.json(user);
};

export const getById = async (req, res,next) => {
    const user = await User.findByPk(req.params.id, {
        attributes: { exclude: ["role"] },
    });
    res.json(user);
};