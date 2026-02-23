"use client";

import { Category } from "@/app/common/types/categories/category.type";
import styles from "@/app/styles/shop.module.css";

interface CategorySidebarProps {
  categories: Category[];
  childCategories: Category[];
  selectedParentCategory: string | null;
  selectedChildCategory: string | null;
  onParentSelect: (id: string) => void;
  onChildSelect: (id: string) => void;
}

export function CategorySidebar({
  categories,
  childCategories,
  selectedParentCategory,
  selectedChildCategory,
  onParentSelect,
  onChildSelect,
}: CategorySidebarProps) {
  return (
    <section className={styles.sidebarSection}>
      <h3 className={styles.sidebarTitle}>Categories</h3>
      <ul className={styles.categoryList}>
        {categories.map((cat) => (
          <div key={cat.id}>
            <li
              className={`${styles.categoryItem} ${selectedParentCategory === cat.id ? styles.active : ""}`}
              onClick={() => onParentSelect(cat.id)}
            >
              {cat.name}
              {selectedParentCategory === cat.id &&
                childCategories.length > 0 && (
                  <span style={{ float: "right" }}>▼</span>
                )}
            </li>

            {selectedParentCategory === cat.id &&
              childCategories.length > 0 && (
                <ul className={styles.categoryListChild}>
                  {childCategories.map((child) => (
                    <li
                      key={child.id}
                      className={`${styles.categoryItemChild} ${selectedChildCategory === child.id ? styles.active : ""}`}
                      onClick={() => onChildSelect(child.id)}
                    >
                      {child.name}
                    </li>
                  ))}
                </ul>
              )}
          </div>
        ))}
      </ul>
    </section>
  );
}
