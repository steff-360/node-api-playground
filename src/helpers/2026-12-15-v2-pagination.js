// Paginacion estandar para cualquier coleccion
function paginate(items, page = 1, limit = 10) {
  const total = items.length;
  const pages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  return {
    data: items.slice(offset, offset + limit),
    meta: { total, page, limit, pages, hasNext: page < pages, hasPrev: page > 1 },
  };
}

function paginateQuery(query, page, limit) {
  const offset = (page - 1) * limit;
  return { ...query, limit, offset };
}

module.exports = { paginate, paginateQuery };
