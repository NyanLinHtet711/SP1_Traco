const responseJson = require("../utils/responseJson");
const services = require("../services/getEcommerceService");

exports.getProduct = async (req, res) => {
  const query = req.query.q || "Apple Watch";
  try {
    const products = await services.getEcommerceService(query);

    responseJson(200, products, res, "Products retrieved successfully");
  } catch (error) {
    console.log(error);

    responseJson(500, [], res, error.message);
  }
};
