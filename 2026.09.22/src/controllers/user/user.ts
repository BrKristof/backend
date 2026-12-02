interface IUser {
    id: number | null;
    email: string;
    name: string;
    age: number;
    password: string;
    role: "admin" | "user";
    avatar: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
}

export class User implements IUser {
    private _id: number | null;
    private _email: string
    private _name: string;
    private _age: number;
    private _avatar: string | null = null;
    private _password: string;
    private _createdAt: Date | null = null;
    private _updatedAt: Date | null = null;
    private _role: "admin" | "user";

    constructor(id: number | null, email: string, name: string, age: number, password: string, createdAt: Date | null, updatedAt: Date | null, avatar: string | null, role: "admin" | "user") {
        this._id = id;
        this._email = email;
        this._name = name;
        this._age = age;
        this._password = password;
        this._role = role;
        this._avatar = avatar;
        this._createdAt = createdAt;
        this._updatedAt = updatedAt;
    }

    get id(): number | null {return this._id;}
    get email(): string {return this._email;}
    get name(): string {return this._name;}
    get age(): number {return this._age;}
    //get password(): string {return this._password;}
    get avatar(): string | null {return this._avatar;}
    get createdAt(): Date | null {return this._createdAt;}
    get updatedAt(): Date | null {return this._updatedAt;}
    get role(): "admin" | "user" {return this._role;}

    set id(id: number | null) {this._id = id;}
    set email(email: string) {this._email = email;}
    set name(name: string) {this._name = name;}
    set age(age: number) {this._age = age;}
    set password(password: string) {this._password = password;}
    set avatar(avatar: string | null) {this._avatar = avatar;}
    set createdAt(createdAt: Date | null) {this._createdAt = createdAt;}
    set updatedAt(updatedAt: Date | null) {this._updatedAt = updatedAt;}
    set role(role: "admin" | "user") {this._role = role;}
}