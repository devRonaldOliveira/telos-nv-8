const UserModel = require('../model/user.model');

const list = async(req, res) => {

 try {   const users = await UserModel.find({}, { password: 0 });
   return res.json(users);
 }
    catch (err) {
        return res.status(400).json({ error: "@users/list", message: "Error listing users" });
}
};

const getById = async (req, res) => {
    const { id } = req.params;


    try { 
        const user = await UserModel.findById(id , { password: 0 });

        if (!user) {
            return res.status(400).json({ 
                error: "@users/getById",
                message: `User not found with id ${id}`
            });
        }

        return res.json(user);
    } catch (err) {
       return res.status(400).json({ 
           error: "@users/getById",
           message: `User not found with id ${id}`
       });
    }

};

const create =  async (req, res) => {
    const { name, email, password, age } = req.body;

    try {
        const user = await UserModel.create({
        name,
        email,
        password,
        age,
    });

    return res.status(201).json(user);
} catch (err) {
    return res.status(400).json({ error: "@users/create",
        message: err.message || "Error creating user" });
}
}
   
const update = async(req, res) => {
    const { id } = req.params;
    const { name, email, password, age } = req.body;

  try {
    const userUpdated = await UserModel.findByIdAndUpdate(id, {
        name,
        email,
        password,
        age,
    }, { new: true });

    if (!userUpdated) {
        throw new Error();
    }

    return res.json(userUpdated);
    } catch (err) {
    return res.status(400).json({ error: "@users/update", 
        message: err.message || `Error updating user with id ${id}` });
    }
}

const deleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        const userDeleted = await UserModel.findByIdAndDelete(id);

        if (!userDeleted) {
            throw new Error();
        }   
        return res.status(200).json({ message: `User deleted successfully ${id}` });
    } catch (err) {
        return res.status(400).json({ error: "@users/getById",
        message: err.message || `Users not found ${id}`});
        }
}

module.exports = {
    list,
    getById,
    create,
    update,
    deleteUser,
}