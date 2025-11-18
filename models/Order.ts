import mongoose, { Schema, Document } from 'mongoose'

export interface IOrderItem {
  product: mongoose.Types.ObjectId
  name: string
  image: string
  size: string
  quantity: number
  price: number
}

export interface IShippingAddress {
  name: string
  phone: string
  address: string
  city: string
  province: string
  postalCode: string
}

export interface IOrder extends Document {
  orderNumber: string
  user: mongoose.Types.ObjectId
  items: IOrderItem[]
  subtotal: number
  shippingCost: number
  total: number
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  paymentMethod: string
  paymentStatus: 'UNPAID' | 'PAID' | 'REFUNDED'
  shippingAddress: IShippingAddress
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const orderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product' },
  name: String,
  image: String,
  size: String,
  quantity: Number,
  price: Number,
})

const shippingAddressSchema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  province: { type: String, required: true },
  postalCode: { type: String, required: true },
})

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, unique: true, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], default: [] },
    subtotal: { type: Number, required: true },
    shippingCost: { type: Number, default: 0 },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'],
      default: 'PENDING',
    },
    paymentMethod: String,
    paymentStatus: {
      type: String,
      enum: ['UNPAID', 'PAID', 'REFUNDED'],
      default: 'UNPAID',
    },
    shippingAddress: { type: shippingAddressSchema, required: true },
    notes: String,
  },
  { timestamps: true }
)

orderSchema.index({ user: 1 })
orderSchema.index({ orderNumber: 1 })
orderSchema.index({ status: 1 })

export default mongoose.models.Order || mongoose.model<IOrder>('Order', orderSchema)
