import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    
    imageUrl: {
      type: String,
      default: "",
      trim: true,
    },
    expiryDate: {
      type: Date,
      default: null,
    },
    manufactureDate: {
      type: Date,
      default: null,
    },
    stockQuantity: {
      type: Number,
      default: 0,
      min: [0, "Stock quantity cannot be negative"],
    },
    brandName: {
      type: String,
      default: "",
      trim: true,
    },
    supplierName: {
      type: String,
      default: "",
      trim: true,
    },
    manufacturerCountry: {
      type: String,
      default: "",
      trim: true,
    },
    discountPercentage: {
      type: Number,
      default: 0,
      min: [0, "Discount cannot be negative"],
      max: [100, "Discount cannot exceed 100%"],
    },
    weightOrSize: {
      type: String,
      default: "",
      trim: true,
    },
    availabilityStatus: {
      type: String,
      enum: ["In Stock", "Out of Stock", "Limited Stock", "Discontinued"],
      default: "In Stock",
    },
    manufacturerName: {
      type: String,
      default: "",
      trim: true,
    },
    customerReviewCount: {
      type: Number,
      default: 0,
      min: [0, "Review count cannot be negative"],
    },
    warrantyPeriod: {
      type: String,
      default: "",
      trim: true,
    },
    temperatureRequirement: {
      type: String,
      default: "",
      trim: true,
    },
    serialNumber: {
      type: String,
      default: "",
      trim: true,
    },
    modelNumber: {
      type: String,
      default: "",
      trim: true,
    },
    color: {
      type: String,
      default: "",
      trim: true,
    },
    freeShippingEligibility: {
      type: Boolean,
      default: false,
    },
    materialType: {
      type: String,
      default: "",
      trim: true,
    },
    couponCode: {
      type: String,
      default: "",
      trim: true,
    },
    warrantyTerms: {
      type: String,
      default: "",
      trim: true,
    },
    countryOfOrigin: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);