import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { identity } from 'rxjs';

type AuthInput = { userName: string; password: string };
type SignInData = { id: number; userName: string };
type AuthResult = { accessToken: string; id: number; userName: string };

@Injectable()
export class AuthService {
  constructor(private userService: UserService) {}

  async authenticate(input: AuthInput): Promise<AuthResult> {
    const user = await this.validateUser(input);

    if (!user) {
      throw new UnauthorizedException('');
    }

    return {
      accessToken: 'New AccessToken',
      id: user.id,
      userName: user.userName,
    };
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
}
