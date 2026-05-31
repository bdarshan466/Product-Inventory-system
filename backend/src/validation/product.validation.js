import Joi from "joi"; 

const objectId = (value, helpers) => {
  if (!value.match(/^[0-9a-fA-F]{24}$/)) {
    return helpers.message('"{{#label}}" must be a valid mongo id');
  }
  return value;
};

const createProduct = {
    body: Joi.object().keys({
        name: Joi.string().required(),
        description: Joi.string().allow('', null),
        quantity: Joi.number().min(0).required(),
        category: Joi.array().items(Joi.string().custom(objectId)).min(1).required(),
    })
}

const getProducts = {
    query: Joi.object().keys({
        keyword: Joi.string().trim().allow('', null),
        categories: Joi.string(),
        page: Joi.number().default(1),
        limit: Joi.number().default(1),
        sortBy: Joi.string().default('createdAt'),
        sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
    })
}

const deleteProduct = {
    params: Joi.object().keys({
        id: Joi.string().custom(objectId).required(),
    })
}

export default {
    createProduct, 
    getProducts,
    deleteProduct,
};