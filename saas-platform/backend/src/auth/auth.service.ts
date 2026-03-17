import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from '../users/user.entity';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(
    email: string,
    password: string,
  ) {

    const existing =
      await this.usersRepository.findOne({
        where: { email },
      });

    if (existing) {
      throw new BadRequestException(
        'Email already registered',
      );
    }

    const hashed =
      await bcrypt.hash(password, 10);

    const user =
      this.usersRepository.create({
        email,
        password: hashed,
      });

    await this.usersRepository.save(user);

    return {
      message: 'User registered successfully',
    };
  }

  async login(
    email: string,
    password: string,
  ) {

    const user =
      await this.usersRepository.findOne({
        where: { email },
      });

    if (!user) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }

    const valid =
      await bcrypt.compare(
        password,
        user.password,
      );

    if (!valid) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const token =
      this.jwtService.sign(payload);

    return {
      access_token: token,
    };
  }

}