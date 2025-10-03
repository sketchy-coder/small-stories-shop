import { useState } from "react";
import styles from "@/styles/Checkout.module.css";

export default function AddressForm({ onAdd }: { onAdd: (addr: any) => void }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    building: "",
    street: "",
    landmark: "",
    type: "home",
    isDefault: false,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.pincode) {
      alert("Please fill all required fields");
      return;
    }
    onAdd({ ...form, id: Date.now() });
    setForm({
      fullName: "",
      email: "",
      phone: "",
      pincode: "",
      city: "",
      state: "",
      building: "",
      street: "",
      landmark: "",
      type: "home",
      isDefault: false,
    });
  }

  return (
    <form onSubmit={handleSubmit} className={styles.addressForm}>
      <div className={styles.formRow}>
        <label>Full Name</label>
        <input name="fullName" value={form.fullName} onChange={handleChange} required />
      </div>
      <div className={styles.formRow}>
        <label>Mobile Number</label>
        <input name="phone" value={form.phone} onChange={handleChange} required />
      </div>
      <div className={styles.formRow}>
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />
      </div>
      <div className={styles.twoCol}>
        <div className={styles.formRow}>
          <label>Pincode</label>
          <input name="pincode" value={form.pincode} onChange={handleChange} required />
        </div>
        <div className={styles.formRow}>
          <label>City</label>
          <input name="city" value={form.city} onChange={handleChange} />
        </div>
      </div>
      <div className={styles.twoCol}>
        <div className={styles.formRow}>
          <label>State</label>
          <input name="state" value={form.state} onChange={handleChange} />
        </div>
        <div className={styles.formRow}>
          <label>Landmark</label>
          <input name="landmark" value={form.landmark} onChange={handleChange} />
        </div>
      </div>
      <div className={styles.formRow}>
        <label>Building / Street</label>
        <input name="building" value={form.building} onChange={handleChange} />
        <input name="street" value={form.street} onChange={handleChange} />
      </div>

      <div className={styles.radioRow}>
        <label>
          <input type="radio" name="type" value="home" checked={form.type === "home"} onChange={handleChange} />
          Home
        </label>
        <label>
          <input type="radio" name="type" value="office" checked={form.type === "office"} onChange={handleChange} />
          Office
        </label>
      </div>

      <label className={styles.checkbox}>
        <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handleChange} />
        Use as default address
      </label>

      <button type="submit" className={styles.addBtn}>+ Add Address</button>
    </form>
  );
}
