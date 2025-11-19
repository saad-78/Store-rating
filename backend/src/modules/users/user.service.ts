import { Role } from '@prisma/client';
import userRepository, { CreateUserData, UserFilters } from './user.repository';
import { hashPassword } from '../../utils/password.util';

class UserService {
  async createUser(data: CreateUserData) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(data.password);

    return userRepository.create({
      ...data,
      password: hashedPassword,
    });
  }

  async getUserById(id: string) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }

    // Don't expose password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async getAllUsers(filters: UserFilters) {
    return userRepository.findAll(filters);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const { comparePassword } = await import('../../utils/password.util');
    const isValidPassword = await comparePassword(currentPassword, user.password);
    if (!isValidPassword) {
      throw new Error('Current password is incorrect');
    }

    const hashedPassword = await hashPassword(newPassword);
    await userRepository.updatePassword(userId, hashedPassword);

    return { message: 'Password updated successfully' };
  }

  async deleteUser(id: string) {
    await userRepository.delete(id);
    return { message: 'User deleted successfully' };
  }

  async getTotalUserCount() {
    return userRepository.getTotalCount();
  }
}

export default new UserService();
