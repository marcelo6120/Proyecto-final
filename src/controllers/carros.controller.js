const querystring = require("querystring");

const index = (req, response) => {
    const query = querystring.stringify(req.query);

    fetch('https://myfakeapi.com/api/cars?' + query)
        .then(res => res.json())
        .then(data => {
            const carros = data.cars; 
            response.render('carros', { carros });
        })
};

module.exports = {
    index
};
