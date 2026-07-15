import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  private users: User[] = [
    {
      id: 1,
      userName: 'Kiet1',
      password: 'Kiet1',
      age: 22,
    },
    {
      id: 2,
      userName: 'Kiet2',
      password: 'Kiet2',
      age: 22,
    },
    {
      id: 3,
      userName: 'Kiet3',
      password: 'Kiet3',
      age: 22,
    },
  ];

  // constructor() {}
  getAllUser(): User[] {
    return this.users;
  }

  getUserById(id: string): User | undefined {
    return this.users.find((user) => user.id === parseInt(id));
  }

  createUser(user: User) {
    if (typeof user.userName !== 'string') {
      throw new Error('Username invalid data!');
    }
    this.users.push(user);
    return user;
  }

  updateUser(id: string, user: User) {
    const isParsed = parseInt(id);

    const userFound = this.users.find((user) => user.id === isParsed);
    if (!userFound) {
      throw new Error('user id not found');
    }

    if (typeof user.userName !== 'string') {
      throw new Error('Username invalid data!');
    }

    const updatedUser = this.users.map((userUpdate) => {
      if (userUpdate.id === userFound.id) {
        return { ...userUpdate, ...user };
      }
      return userUpdate;
    });

    return updatedUser;
  }

  deleteUser(id: string) {
    const isParsed = parseInt(id);
    const userFound = this.users.find((user) => user.id === isParsed);
    if (!userFound) {
      throw new Error('Cannot find user id');
    }

    const deletedUser = this.users.filter((deletedUser) => {
      return deletedUser.id !== isParsed;
    });
    return deletedUser;
  }

  findUserByName(userName: string): User | undefined {
    const userFound = this.users.find((user) => user.userName === userName);
    if (!userFound) {
      throw new Error('Cannot find username');
    }

    return userFound;
  }
}
