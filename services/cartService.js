// ========================================
// 購物車服務
// ========================================

const {
  fetchCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
} = require("../api");
const { validateCartQuantity, formatCurrency } = require("../utils");

/**
 * 取得購物車
 * @returns {Promise<Object>}
 */
async function getCart() {
  const cart = await fetchCart();
  return cart;
}

/**
 * 加入商品到購物車
 * @param {string} productId - 產品 ID
 * @param {number} quantity - 數量
 * @returns {Promise<Object>}
 */
async function addProductToCart(productId, quantity) {
  const validation = validateCartQuantity(quantity);
  if (!validation.isValid) {
    return { success: false, error: validation.error };
  }

  try {
    const data = await addToCart(productId, quantity);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 更新購物車商品數量
 * @param {string} cartId - 購物車項目 ID
 * @param {number} quantity - 新數量
 * @returns {Promise<Object>}
 */
async function updateProduct(cartId, quantity) {
  const validation = validateCartQuantity(quantity);
  if (!validation.isValid) {
    return { success: false, error: validation.error };
  }

  try {
    const data = await updateCartItem(cartId, quantity);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 移除購物車商品
 * @param {string} cartId - 購物車項目 ID
 * @returns {Promise<Object>}
 */
async function removeProduct(cartId) {
  try {
    const data = await deleteCartItem(cartId);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 清空購物車
 * @returns {Promise<Object>}
 */
async function emptyCart() {
  try {
    const data = await clearCart();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 計算購物車總金額
 * @returns {Promise<Object>}
 */
async function getCartTotal() {
  const cart = await fetchCart();
  const itemCount = cart.carts ? cart.carts.length : 0;

  return {
    total: cart.total || 0,
    finalTotal: cart.finalTotal || 0,
    itemCount,
  };
}

/**
 * 顯示購物車內容
 * @param {Object} cart - 購物車資料
 */
function displayCart(cart) {
  const items = cart && cart.carts ? cart.carts : [];

  if (!items.length) {
    console.log("購物車是空的");
    return;
  }

  console.log("購物車內容：");
  console.log("----------------------------------------");

  items.forEach((item, index) => {
    const title = item.product?.title || "未命名商品";
    const quantity = item.quantity;
    const unitPrice = formatCurrency(item.product?.price || 0);
    const subtotal = formatCurrency(item.product?.price * item.quantity || 0);

    console.log(`${index + 1}. ${title}`);
    console.log(`   數量：${quantity}`);
    console.log(`   單價：${unitPrice}`);
    console.log(`   小計：${subtotal}`);
    console.log("----------------------------------------");
  });

  const total = formatCurrency(cart.total || 0);
  const finalTotal = formatCurrency(cart.finalTotal || 0);

  console.log(`商品總計：${total}`);
  console.log(`折扣後金額：${finalTotal}`);
}

module.exports = {
  getCart,
  addProductToCart,
  updateProduct,
  removeProduct,
  emptyCart,
  getCartTotal,
  displayCart,
};
