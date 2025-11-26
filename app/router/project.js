module.exports = (app, router) => {
  const { project: projectController } = app.controller
  router.get('/api/project/getList', projectController.getList.bind(projectController))
}
