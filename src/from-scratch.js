const coolGreeting = (person) => {
  return person.isCool?`What is UP ${person.name.toUpperCase()}? How you been doin'?`:`Greetings ${person.name}, how have you been lately?`
};

const haveBirthday = (person) => {
person.age++
return person
};

const becomeSecretAgent = (person, name) => {
  person.spyHandle=`${name}`
  delete person.name
  

};

const carMaker = (name,maker,year) => {

  return {name,maker,year,needsOilChange:false}
};

const weAreNotFriends = (person) => {
return person.friends.splice(person.friends.length-1,1)[0]
};

const listHobbies = (person) => {
  person.hobbies.forEach(element => {
    console.log(`${person.name} likes ${element}.`)
  });

};

const getNextOpponent = (team) => {
  return team.matches[0]?team.matches[0]["teamName"]:null

};

const listAllKeys = (obj) => {
  return Object.keys(obj)
};

const listAllValues = (obj) => {
  return Object.values(obj)
};

const convertToMatrix = (obj) => {
  return obj[0]?[[...Object.keys(obj[0])],...obj.map((val) => [...Object.values(val)])]:[]
};
convertToMatrix([])
module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
