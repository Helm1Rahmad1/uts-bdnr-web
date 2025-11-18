import mongoose, { Schema, Document } from 'mongoose'
import bcrypt from 'bcrypt'

export interface IUser extends Document {
  name: string
  email: string
  passwordHash: string
  role: 'user' | 'admin'
  phone?: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
  comparePassword: (password: string) => Promise<boolean>
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    phone: String,
    avatar: String,
  },
  { timestamps: true }
)

userSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.passwordHash)
}

export default mongoose.models.User || mongoose.model<IUser>('User', userSchema)
