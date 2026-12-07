const express = require('express')
const morgan = require('morgan')
const app = express()
app.use(express.urlencoded({extended: false}))
app.use(express.static('public'))


app.use(morgan('dev'))

app.get('/', (req, res) => {
  res.render('home.ejs')
})


app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))

app.get('/', (req, res) => {
  res.send('Our Fruits app is running!')
})

app.get('/fruits/new', (req, res) => {
    res.render('fruits/new.ejs')
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
