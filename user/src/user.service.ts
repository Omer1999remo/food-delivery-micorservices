import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    phone: string;
    addresses: string[];
    createdAt: Date;
}

@Injectable()
export class UserService {
    private users: User[] = [];
    private idCounter = 1;

    async create(userData: any): Promise<User> {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const user: User = {
            id: String(this.idCounter++),
            email: userData.email,
            password: hashedPassword,
            name: userData.name,
            phone: userData.phone,
            addresses: userData.addresses || [],
            createdAt: new Date(),
        };
        this.users.push(user);
        console.log(`✅ User registered: ${user.email}`);
        const { password, ...result } = user;
        return result as User;
    }

    findOne(id: string): User | undefined {
        const user = this.users.find(u => u.id === id);
        if (user) {
            const { password, ...result } = user;
            return result as User;
        }
        return undefined;
    }

    async validate(credentials: { email: string; password: string }): Promise<any> {
        const user = this.users.find(u => u.email === credentials.email);
        if (user && await bcrypt.compare(credentials.password, user.password)) {
            const { password, ...result } = user;
            return { ...result, token: 'jwt-token-placeholder' };
        }
        return null;
    }
}