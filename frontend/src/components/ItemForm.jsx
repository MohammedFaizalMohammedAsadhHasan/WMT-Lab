import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: "",
      description: "",
      imageUrl: "",
      expiryDate: "",
      manufactureDate: "",
      stockQuantity: "",
      brandName: "",
      supplierName: "",
      manufacturerCountry: "",
      discountPercentage: "",
      weightOrSize: "",
      availabilityStatus: "In Stock",
      manufacturerName: "",
      customerReviewCount: "",
      warrantyPeriod: "",
      temperatureRequirement: "",
      serialNumber: "",
      modelNumber: "",
      color: "",
      freeShippingEligibility: false,
      materialType: "",
      couponCode: "",
      warrantyTerms: "",
      countryOfOrigin: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      stockQuantity: Number(formData.stockQuantity) || 0,
      discountPercentage: Number(formData.discountPercentage) || 0,
      customerReviewCount: Number(formData.customerReviewCount) || 0,
      freeShippingEligibility: formData.freeShippingEligibility === "true" || formData.freeShippingEligibility === true,
      expiryDate: formData.expiryDate || null,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <label>Expiry Date</label>
      <input type="date" name="expiryDate" value={formData.expiryDate} onChange={handleChange} />

      <label>Manufacture Date</label>
      <input type="date" name="manufactureDate" value={formData.manufactureDate} onChange={handleChange} />

      <label>Stock Quantity</label>
      <input type="number" name="stockQuantity" value={formData.stockQuantity} onChange={handleChange} min="0" />

      <label>Brand Name</label>
      <input name="brandName" value={formData.brandName} onChange={handleChange} />

      <label>Supplier Name</label>
      <input name="supplierName" value={formData.supplierName} onChange={handleChange} />

      <label>Manufacturer Country</label>
      <input name="manufacturerCountry" value={formData.manufacturerCountry} onChange={handleChange} />

      <label>Discount Percentage (%)</label>
      <input type="number" name="discountPercentage" value={formData.discountPercentage} onChange={handleChange} min="0" max="100" />

      <label>Weight / Size</label>
      <input name="weightOrSize" value={formData.weightOrSize} onChange={handleChange} />

      <label>Availability Status</label>
      <select name="availabilityStatus" value={formData.availabilityStatus} onChange={handleChange}>
        <option value="In Stock">In Stock</option>
        <option value="Out of Stock">Out of Stock</option>
        <option value="Limited Stock">Limited Stock</option>
        <option value="Discontinued">Discontinued</option>
      </select>

      <label>Manufacturer Name</label>
      <input name="manufacturerName" value={formData.manufacturerName} onChange={handleChange} />

      <label>Customer Review Count</label>
      <input type="number" name="customerReviewCount" value={formData.customerReviewCount} onChange={handleChange} min="0" />

      <label>Warranty Period</label>
      <input name="warrantyPeriod" value={formData.warrantyPeriod} onChange={handleChange} />

      <label>Temperature Requirement</label>
      <input name="temperatureRequirement" value={formData.temperatureRequirement} onChange={handleChange} />

      <label>Serial Number</label>
      <input name="serialNumber" value={formData.serialNumber} onChange={handleChange} />

      <label>Model Number</label>
      <input name="modelNumber" value={formData.modelNumber} onChange={handleChange} />

      <label>Color</label>
      <input name="color" value={formData.color} onChange={handleChange} />

      <label>
        <input type="checkbox" name="freeShippingEligibility" checked={formData.freeShippingEligibility} onChange={(e) => setFormData(prev => ({ ...prev, freeShippingEligibility: e.target.checked }))} />
        Free Shipping Eligibility
      </label>

      <label>Material Type</label>
      <input name="materialType" value={formData.materialType} onChange={handleChange} />

      <label>Coupon Code</label>
      <input name="couponCode" value={formData.couponCode} onChange={handleChange} />

      <label>Warranty Terms</label>
      <textarea name="warrantyTerms" rows="3" value={formData.warrantyTerms} onChange={handleChange}></textarea>

      <label>Country of Origin</label>
      <input name="countryOfOrigin" value={formData.countryOfOrigin} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;