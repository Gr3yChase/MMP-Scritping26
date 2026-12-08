function write()
{
    console.log("write");

//let gameEnding = document.querySelector("input[name=gameEnding]").value;
let gameEnding =  document.getElementById("gameEnding").value;
console.log(gameEnding)
    let developerName = document.getElementById("developerName").value;
    let gameAnimal = document.getElementById("gameAnimal").value;
let workHours = document.getElementById("workHours").value;
let food = document.getElementById("food").value;
let friendName = document.getElementById("friendName").value;
let brokenObject = document.getElementById("brokenObject").value;
let skyColour = document.getElementById("skyColour").value;
let playerAnimal = document.getElementById("playerAnimal").value;
let mythicalCreature = document.getElementById("mythicalCreature").value;
let creatureSound = document.getElementById("creatureSound").value;
let activePlayers = document.getElementById("activePlayers").value;
let vehicle = document.getElementById("vehicle").value;





 document.getElementById('storyOutput').innerHTML = `One day ${developerName} decided to make a game about ${gameAnimal}. The idea sounded pretty stupid at first but they decided to go with it anyways but After spending ${workHours} hours working on the game and eating nothing but ${food} they finally had something that was somewhat playable. They invited their friend ${friendName} to come test it out and see what they thought.

Everything was going pretty well until their friend found a random ${brokenObject} that somehow broke the entire game. The sky turned ${skyColour} buildings started flying around and every player got turned into a ${playerAnimal}. Neither of them had any idea what was going on. They tried restarting the game but that somehow made things even worse now there was a giant ${mythicalCreature} chasing everyone around the map while making noises that sounded like a ${creatureSound}.

Instead of fixing the game, they decided to publish it anyways just to see what would happen. The next morning they woke up to find out that the game had ${activePlayers} active players. Apparently people actually enjoyed how broken the game was they ended up making enough money to buy a ${vehicle} and decided that making terrible games was probably a better idea than getting an actual job it definitely wasn't what they originally planned but it worked out in the end.
`
}
