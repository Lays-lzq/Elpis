module.exports = (app) => {
  const BaseService = require('./base')(app)
  return class ProjectService extends BaseService {
    async getList() {
      return [
        { id: 1, name: 'project1', desc: 'project1 desc' },
        { id: 2, name: 'project2', desc: 'project2 desc' },
        { id: 3, name: 'project3', desc: 'project3 desc' },
      ]
    }
  }
}
