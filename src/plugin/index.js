const { getUUDI } = require('../plugin/get-uuid.plugin')
const { getAge } = require('../plugin/get-age.plugin')
const { http } = require('../plugin/http-client.plugin')


module.exports = {
    getUUDI,
    getAge,
    http
}