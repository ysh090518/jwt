import { CreateUserDto } from "../dto/create-user-dto.js";
import { LoginDto } from "../dto/login-dto.js";
import { User } from "../models/User.js";
import * as userRepository from "../repositories/userRepository.js";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const findByEmail = async (email: string): Promise<User> => {
  const user = await userRepository.findOnebyEmail(email);

  if (!user) {
    throw new Error(`User with email ${email} not found`);
  }
  return user;
};

export const save = async (user: CreateUserDto): Promise<User> => {
  if (!user.name || !user.email || !user.password) {
    throw new Error("User name, email, and password are requierd");
  }
  const existUser = await userRepository.findOnebyEmail(user.email);
  if (existUser) {
    throw new Error(`User with email ${user.email} already exists`);
  }
  user.password = bcrypt.hashSync(user.password, 10);
  return await userRepository.save(user.toEntity());
};

export const login = async (LoginDto: LoginDto): Promise<string> => {
  const user = await userRepository.findOnebyEmail(LoginDto.email);
  if (!user) {
    throw new Error("error: User not found");
  }

  const isPasswordValid = bcrypt.compareSync(LoginDto.password, user.password);
  if (!isPasswordValid) {
    throw new Error("error: Invalid password");
  }
  const token = jwt.sign({ id: user.id, email: user.email }, "dkdkdkdkdkdk", {
    expiresIn: "1h",
  });
  return token;
};

export const verifyToken = async (token: string): Promise<User> => {
    const decoded = jwt.verify(token, "dkdkdkdkdkdk") as { id: number, email: string };
    const user = await findByEmail(decoded.email);

    if (!user) {
        throw new Error("error: User not found");
    }

    return user
}