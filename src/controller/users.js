import user from "../Database/models/users.js";
import bcrypt from "bcrypt";  

// Get all users
export const getAllUsers = async (req, res) => {
    try {
        const users = await user.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

//get single user by id
export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await user.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error("Error fetching user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

//create user 
export const createUser = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, gender, role, status, date_of_birth, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await user.create({
            fullName,
            email,
            phoneNumber,
            gender,
            role,
            status,
            date_of_birth,
            password: hashedPassword
        });
        res.status(201).json(newUser);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

//update user
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { fullName, email, phoneNumber, gender, role, status, date_of_birth, password } = req.body;
        const userToUpdate = await user.findByPk(id);
        if (!userToUpdate) {
            return res.status(404).json({ error: "User not found" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await userToUpdate.update({
            fullName,
            email,
            phoneNumber,
            gender,
            role,
            status,
            date_of_birth,
            password: hashedPassword
        });
        res.status(200).json(userToUpdate);
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

//delete user 
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const userToDelete = await user.findByPk(id);
        if (!userToDelete) {
            return res.status(404).json({ error: "User not found" });
        }
        await userToDelete.destroy();
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};