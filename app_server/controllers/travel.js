var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

/*GT Travel view*/
const travel = (req, res) => {
    res.render('travel', 
        {title: 'Travlr Gateways',
         trips: trips   
        });
};

module.exports = {
    travel
};