import { Schema, model, Types } from 'mongoose'

const ReviewSchema = new Schema(
  {
    productId: { type: Types.ObjectId, ref: 'Product', required: true },
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String
  },
  { timestamps: true }
)

export const Review = model('Review', ReviewSchema)
