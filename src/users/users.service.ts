import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  private removePassword(user: User): Omit<User, 'password'> {
    const { password, ...result } = user;
    return result;
  }

  async create(createUserDto: CreateUserDto): Promise<Omit<User, 'password'>> {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const data: Prisma.UserCreateInput = {
      ...createUserDto,
      password: hashedPassword,
    };

    const newUser = await this.prisma.user.create({ data });
    return this.removePassword(newUser);
  }

  async findAll(): Promise<Omit<User, 'password'>[]> {
    const users = await this.prisma.user.findMany();
    return users.map((user) => this.removePassword(user));
  }

  async findOne(id: string): Promise<Omit<User, 'password'>> {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID '${id}' not found.`);
    }
    return this.removePassword(user);
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<Omit<User, 'password'>> {
    await this.findOne(id); // Check if user exists first
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
    return this.removePassword(updatedUser);
  }

  async remove(id: string): Promise<Omit<User, 'password'>> {
    await this.findOne(id); // Check if user exists first
    const deletedUser = await this.prisma.user.delete({ where: { id } });
    return this.removePassword(deletedUser);
  }
}
