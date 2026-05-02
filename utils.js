// ========================================
// 工具函式
// ========================================

const dayjs = require("dayjs");

/**
 * 計算產品折扣率
 * @param {Object} product - 產品物件，需包含 origin_price, price
 * @returns {string} - 例如 '8折'
 */
function getDiscountRate(product) {
  const { origin_price, price } = product;

  // 沒有原價或原價 <= 0，就視為無折扣
  if (!origin_price || origin_price <= 0 || price >= origin_price) {
    return "無折扣";
  }

  // 折扣 = 售價 / 原價，例如 800 / 1000 = 0.8 → 8 折
  const rate = price / origin_price;
  const discount = Math.round(rate * 10); // 四捨五入到整數折數

  return `${discount}折`;
}

/**
 * 取得所有產品分類（不重複）
 * @param {Array} products - 產品陣列
 * @returns {Array} - 分類陣列
 */
function getAllCategories(products) {
  const set = new Set();
  products.forEach((product) => {
    if (product.category) {
      set.add(product.category);
    }
  });
  return Array.from(set);
}

/**
 * 格式化日期
 * @param {number} timestamp - Unix timestamp（秒）
 * @returns {string} - 'YYYY/MM/DD HH:mm'
 */
function formatDate(timestamp) {
  return dayjs.unix(timestamp).format("YYYY/MM/DD HH:mm");
}

/**
 * 計算距今天數
 * @param {number} timestamp - Unix timestamp（秒）
 * @returns {string} - 例如 '3 天前' 或 '今天'
 */
function getDaysAgo(timestamp) {
  const today = dayjs().startOf("day");
  const date = dayjs.unix(timestamp).startOf("day");
  const diff = today.diff(date, "day");

  if (diff === 0) return "今天";
  return `${diff} 天前`;
}

/**
 * 驗證訂單使用者資料
 * @param {Object} data - 使用者資料
 * @returns {Object} - { isValid: boolean, errors: string[] }
 */
function validateOrderUser(data) {
  const errors = [];

  // name: 不可為空
  if (!data.name || data.name.trim() === "") {
    errors.push("姓名不可為空");
  }

  // tel: 必須是 09 開頭的 10 位數字
  const telRule = /^09\d{8}$/;
  if (!telRule.test(data.tel)) {
    errors.push("電話格式不正確");
  }

  // email: 必須包含 @ 符號
  if (!data.email || !data.email.includes("@")) {
    errors.push("Email 格式不正確");
  }

  // address: 不可為空
  if (!data.address || data.address.trim() === "") {
    errors.push("地址不可為空");
  }

  // payment: 必須是 'ATM', 'Credit Card', 'Apple Pay' 其中之一
  const validPayments = ["ATM", "Credit Card", "Apple Pay"];
  if (!validPayments.includes(data.payment)) {
    errors.push("付款方式不正確");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * 驗證購物車數量
 * @param {number} quantity - 數量
 * @returns {Object} - { isValid: boolean, error?: string }
 */
function validateCartQuantity(quantity) {
  // 必須是正整數
  if (!Number.isInteger(quantity)) {
    return { isValid: false, error: "數量必須為正整數" };
  }

  if (quantity < 1) {
    return { isValid: false, error: "數量不可小於 1" };
  }

  if (quantity > 99) {
    return { isValid: false, error: "數量不可大於 99" };
  }

  return { isValid: true };
}

/**
 * 格式化金額
 * @param {number} amount - 金額
 * @returns {string} - 'NT$ 1,000' 這種格式
 */
function formatCurrency(amount) {
  const formatted = amount.toLocaleString("zh-TW", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `NT$ ${formatted}`;
}

module.exports = {
  getDiscountRate,
  getAllCategories,
  formatDate,
  getDaysAgo,
  validateOrderUser,
  validateCartQuantity,
  formatCurrency,
};
