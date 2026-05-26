const { User, Order } = require("../models");

async function getUserDetails(id) {
  try {

    const user = await User.findOne({
      where: {
        id: id
      }
    });

    const orders = await Order.findAll({
      where: {
        userId: id
      },
      order: [["createdAt", "DESC"]]
    });

    let totalSpent = 0;

    for (let i = 0; i < orders.length; i++) {
      totalSpent += orders[i].total;
    }

    if (user) {

      const result = {
        user: user,
        orders: orders,
        totalSpent: totalSpent
      };

      return result;

    } else {

      return {
        error: true,
        message: "No user found"
      };

    }

  } catch (e) {

    console.log(e);

    return {
      error: true,
      msg: "server error"
    };

  }
}

module.exports = getUserDetails;