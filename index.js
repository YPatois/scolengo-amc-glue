const { Skolengo } = require("scolengo-api");

const configdata = require('./config.json');

Skolengo.fromConfigObject(configdata).then(async user => {
  const infoUser = await user.getUserInfo()
  console.log(`Correctement authentifié sous l'identifiant ${infoUser.id}`)
})

