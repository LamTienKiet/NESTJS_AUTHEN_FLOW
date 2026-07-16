import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { identity } from 'rxjs';
import { JwtService } from '@nestjs/jwt';

type AuthInput = { userName: string; password: string };
type SignInData = { id: number; userName: string };
type AuthResult = { accessToken: string; id: number; userName: string };

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async authenticate(input: AuthInput): Promise<AuthResult> {
    const user = await this.validateUser(input);

    if (!user) {
      throw new UnauthorizedException('');
    }

    return this.signIn(user);
  }

  async validateUser(input: AuthInput): Promise<SignInData | undefined> {
    const user = await this.userService.findUserByName(input.userName);

    if (user && user.password === input.password) {
      return {
        id: user?.id,
        userName: user?.userName,
      };
    }

    return undefined;
  }

  async signIn(user: SignInData): Promise<AuthResult> {
    const tokenPayload = {
      sub: user.id,
      username: user.userName,
    };

    const accessToken = await this.jwtService.signAsync(tokenPayload);

    return { accessToken, userName: user.userName, id: user.id };
  }
}
