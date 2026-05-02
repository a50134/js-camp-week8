// ========================================
// 訂單服務
// ========================================

const {
  createOrder,
  fetchOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../api");
const {
  validateOrderUser,
  formatDate,
  getDaysAgo,
  formatCurrency,
} = require("../utils");

/**
 * 建立新訂單
 * @param {Object} userInfo - 使用者資料
 * @returns {Promise<Object>}
 */
async function placeOrder(userInfo) {
  const validation = validateOrderUser(userInfo);

  if (!validation.isValid) {
    return { success: false, errors: validation.errors };
  }

  try {
    const data = await createOrder(userInfo);
    return { success: true, data };
  } catch (error) {
    return { success: false, errors: [error.message] };
  }
}

/**
 * 取得所有訂單
 * @returns {Promise<Array>}
 */
async function getOrders() {
  const orders = await fetchOrders();
  return orders;
}

/**
 * 取得未付款訂單
 * @returns {Promise<Array>}
 */
async function getUnpaidOrders() {
  const orders = await fetchOrders();
  return orders.filter((order) => order.paid === false);
}

/**
 * 取得已付款訂單
 * @returns {Promise<Array>}
 */
async function getPaidOrders() {
  const orders = await fetchOrders();
  return orders.filter((order) => order.paid === true);
}

/**
 * 更新訂單付款狀態
 * @param {string} orderId - 訂單 ID
 * @param {boolean} isPaid - 是否已付款
 * @returns {Promise<Object>}
 */
async function updatePaymentStatus(orderId, isPaid) {
  try {
    const data = await updateOrderStatus(orderId, isPaid);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 刪除訂單
 * @param {string} orderId - 訂單 ID
 * @returns {Promise<Object>}
 */
async function removeOrder(orderId) {
  try {
    const data = await deleteOrder(orderId);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * 格式化訂單資訊
 * @param {Object} order - 訂單物件
 * @returns {Object} - 格式化後的訂單
 */
function formatOrder(order) {
  const total = order.total || 0;
  const createdAtTs = order.createdAt; // Unix timestamp（秒）

  return {
    id: order.id,
    user: order.user,
    products: order.products,
    total,
    totalFormatted: formatCurrency(total),
    paid: order.paid,
    paidText: order.paid ? "已付款" : "未付款",
    createdAt: formatDate(createdAtTs),
    daysAgo: getDaysAgo(createdAtTs),
  };
}

/**
 * 顯示訂單列表
 * @param {Array} orders - 訂單陣列
 */
function displayOrders(orders) {
  if (!orders || orders.length === 0) {
    console.log("沒有訂單");
    return;
  }

  console.log("訂單列表：");

  orders.forEach((order, index) => {
    const fo = formatOrder(order);
    const user = fo.user || {};
    const paidText = fo.paidText;
    const createdAtText = fo.createdAt;
    const daysAgoText = fo.daysAgo;

    console.log("========================================");
    console.log(`訂單 ${index + 1}`);
    console.log("----------------------------------------");
    console.log(`訂單編號：${fo.id}`);
    console.log(`顧客姓名：${user.name || ""}`);
    console.log(`聯絡電話：${user.tel || ""}`);
    console.log(`寄送地址：${user.address || ""}`);
    console.log(`付款方式：${user.payment || ""}`);
    console.log(`訂單金額：${fo.totalFormatted}`);
    console.log(`付款狀態：${paidText}`);
    console.log(`建立時間：${createdAtText} (${daysAgoText})`);
    console.log("----------------------------------------");
    console.log("商品明細：");

    fo.products.forEach((item) => {
      const title = item.product?.title || "";
      const qty = item.quantity;
      console.log(`  - ${title} x ${qty}（產品數量）`);
    });
  });

  console.log("========================================");
}

module.exports = {
  placeOrder,
  getOrders,
  getUnpaidOrders,
  getPaidOrders,
  updatePaymentStatus,
  removeOrder,
  formatOrder,
  displayOrders,
};
