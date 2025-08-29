import { Schema, model, Types } from 'mongoose'

const CartItemSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    productId: { type: Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, default: 1 }
  },
  { timestamps: { createdAt: 'addedAt', updatedAt: false } }
)

export const CartItem = model('CartItem', CartItemSchema)
