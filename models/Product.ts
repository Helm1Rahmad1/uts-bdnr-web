import mongoose, { Schema, Document } from 'mongoose'

export interface IProduct extends Document {
  name: string
  slug: string
  description: string
  images: string[]
  category: mongoose.Types.ObjectId
  brand: mongoose.Types.ObjectId
  sizes: string[]
  condition: 'new' | 'like-new' | 'good' | 'fair'
  price: number
  originalPrice?: number
  stock: number
  sold: number
  avgRating: number
  ratingCount: number
  tags: string[]
  featured: boolean
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    brand: { type: Schema.Types.ObjectId, ref: 'Brand', required: true },
    sizes: { type: [String], default: [] },
    condition: {
      type: String,
      enum: ['new', 'like-new', 'good', 'fair'],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    stock: { type: Number, required: true, default: 0 },
    sold: { type: Number, default: 0 },
    avgRating: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
)

productSchema.index({ slug: 1 })
productSchema.index({ category: 1 })
productSchema.index({ brand: 1 })
productSchema.index({ name: 'text', description: 'text' })

export default mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema)
