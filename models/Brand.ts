import mongoose, { Schema, Document } from 'mongoose'

export interface IBrand extends Document {
  name: string
  slug: string
  logo?: string
  description?: string
  createdAt: Date
}

const brandSchema = new Schema<IBrand>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    logo: String,
    description: String,
  },
  { timestamps: true }
)

export default mongoose.models.Brand || mongoose.model<IBrand>('Brand', brandSchema)
