const jsonServer = require('json-server')

const lynx= jsonServer.create()

const router = jsonServer.router('db.json')

const middleware = jsonServer.defaults()

lynx.use(middleware)
lynx.use(router)

const PORT = process.env.PORT || 3001

lynx.listen(PORT, () => {
    console.log(`lynx running at port ${PORT} and waiting for client request`);

})