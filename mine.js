const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
    host : ' ',
    username : 'snowsmp'
})

bot.on('spawn', () => {
    console.log('snowSmp Guard is now online! 24/7')
    setInterval(() => {
        bot.jump()
    } , 6000)
})                      //Programmed by Abdallah
         
bot.on('end ', () => {
    setTimeout(() => {
        location.reload()
    }, 5000)
})