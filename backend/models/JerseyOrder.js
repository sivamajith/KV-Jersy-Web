import mongoose from 'mongoose';

const jerseyOrderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Player / customer name is required'],
      trim: true,
    },
    size: {
      type: String,
      required: [true, 'Jersey size is required'],
      trim: true,
    },
    backNumber: {
      type: String,
      required: [true, 'Back number is required'],
      trim: true,
    },
    sleeveType: {
      type: String,
      enum: ['Half Hand', 'Full Hand'],
      required: [true, 'Sleeve type is required'],
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret.orderId;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const JerseyOrder = mongoose.model('JerseyOrder', jerseyOrderSchema);

export default JerseyOrder;
