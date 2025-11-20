module.exports = {
  '/api/project/list': {
    get: {
      query: {
        type: 'object',
        properties: {
          page: { type: 'string' },
          pageSize: { type: 'string' },
        },
        required: ['page', 'pageSize'],
      },
    },
  },
}
