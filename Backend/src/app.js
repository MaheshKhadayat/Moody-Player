const express = require('express')
const cors = require('cors')
const songroute = require ('../src/routes/songs.route')

const app = express()
app.use(express.json())

app.use(cors())
/*Remember make a route section there and then use it in server if u dont use how will he know */
app.use('/songs',songroute);

module.exports = app