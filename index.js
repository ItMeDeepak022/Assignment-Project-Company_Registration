let express = require('express');
let app = express();
let mongoose = require('mongoose');
require('dotenv').config();
let cors = require('cors');
const {  authRoute } = require('./routes/authRoute');
const { companyRoute } = require('./routes/companyRoutes');
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send({
    status: true,
    message: 'backend is running on web..',
  });
});

app.use('/api/company',authRoute)
app.use('/api/company',companyRoute)

  mongoose.connect(process.env.DBURL)
  .then(() => {
    // server link  http://localhost:1000
    app.listen(process.env.PORT, () => {
      console.log('MonngoDb connected to Atlas', process.env.PORT);
    });
  })
  .catch((err) => {
    console.log(err);
  });
