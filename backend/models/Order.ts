import { Schema, model, Types } from 'mongoose'

const OrderSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: Types.ObjectId, ref: 'Product', required: true },
        name: String,
        quantity: Number,
        price: Number
      }
    ],
    total: Number,
    status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' }
  },
  { timestamps: true }
)

export const Order = model('Order', OrderSchema)
