// components/SavedAddress.tsx
import styles from "@/styles/Checkout.module.css";

type Props = {
  address: any;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onSetDefault: () => void;
};

export default function SavedAddress({ address, isSelected, onSelect, onRemove, onSetDefault }: Props) {
  return (
    <div className={`${styles.savedCard} ${isSelected ? styles.savedCardActive : ""}`} onClick={onSelect}>
      <div className={styles.savedHeader}>
        <div>
          <strong>{address.fullName}</strong>
          <div className={styles.smallText}>{address.mobile}</div>
        </div>
        <div className={styles.savedActions}>
          {address.isDefault && <span className={styles.defaultBadge}>DEFAULT</span>}
          <button className={styles.linkBtn} onClick={(e) => { e.stopPropagation(); onSetDefault(); }}>Set Default</button>
          <button className={styles.linkBtnDanger} onClick={(e) => { e.stopPropagation(); onRemove(); }}>Remove</button>
        </div>
      </div>

      <div className={styles.addressText}>
        {address.building && <>{address.building}, </>}
        {address.street && <>{address.street}, </>}
        {address.city} {address.pincode}
      </div>
    </div>
  );
}
