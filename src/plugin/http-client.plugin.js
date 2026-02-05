const axios = require('axios')



const httpClientPlugin = {
    get: async(url) => {
        const { data } = await axios.get(url)
        return data

        // const res = await axios.get(url)
        // return res.data
    },

    post: async(url,body) => {},
    put: async(url, body) => {},
    delete: async(url) => {}
}

module.exports = {
    http: httpClientPlugin,
}