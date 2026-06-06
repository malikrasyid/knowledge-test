import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) {}

  findByUsername(username: string) {
    return this.usersRepository.findByUsername(
      username,
    );
  }

  findById(id: string) {
    return this.usersRepository.findById(id);
  }

  create(username: string, password: string) {
    return this.usersRepository.create({
      username,
      password,
    });
  }
}