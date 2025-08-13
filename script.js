const array = ["Left", "Down", "Right", "Up"]
let hero
let jsonObj = {
    "Vahn":{"HyperArts":[], "MartialArts": [], "NoCombos":[]}, 
    "Noa":{"HyperArts":[], "MartialArts": [], "NoCombos":[]}, 
    "Gala":{"HyperArts":[], "MartialArts": [], "NoCombos":[]}
}
let TripleMoves = Get3Move()
let QuadrupleMoves = Get4Move()
let PentupleMoves = Get5Move()
main()

function main(){
    GetMovesFor("Noa")
    GetMovesFor("Vahn")
    GetMovesFor("Gala")
    UpdateDownloadFile()
    RenderAllHeroes()
}

function GetMovesFor(heroName){
    TripleMoves.forEach(move => AddMovesToList(heroName, move, 'ThreeMove'))
    QuadrupleMoves.forEach(move => AddMovesToList(heroName, move, 'FourMove'))
    PentupleMoves.forEach(move => AddMovesToList(heroName, move, 'FiveMove'))
}

function SetClicked(e){
    let element = e.target
    let hero = jsonObj[e.target.querySelector('data').innerHTML]
    if (e.shiftKey){
        if (!hero.HyperArts.includes(element.value)){
            hero.HyperArts.push(element.value)
            if (hero.MartialArts.includes(element.value)){
                hero.MartialArts.splice(hero.MartialArts.lastIndexOf(element.value),1)
            }
            if (hero.NoCombos.includes(element.value)){
                hero.NoCombos.splice(hero.NoCombos.lastIndexOf(element.value),1)
            }
        }
        else {
            let moveIndex = hero.HyperArts.lastIndexOf(element.value)
            hero.HyperArts.splice(moveIndex,1)
        }
    }
    else if (e.ctrlKey){
        if (!hero.MartialArts.includes(element.value)){
            hero.MartialArts.push(element.value)
            if (hero.NoCombos.includes(element.value)){
                hero.NoCombos.splice(hero.NoCombos.lastIndexOf(element.value),1)
            }
            if (hero.HyperArts.includes(element.value)){
                hero.HyperArts.splice(hero.HyperArts.lastIndexOf(element.value),1)
            }
        }
        else {
            let moveIndex = hero.MartialArts.lastIndexOf(element.value)
            hero.MartialArts.splice(moveIndex,1)
        }
    }
    else if (!e.CtrlKey & !e.shiftKey ){
        if (!hero.NoCombos.includes(element.value)){
            hero.NoCombos.push(element.value)
            if (hero.MartialArts.includes(element.value)){
                hero.MartialArts.splice(hero.MartialArts.lastIndexOf(element.value),1)
            }
            if (hero.HyperArts.includes(element.value)){
                hero.HyperArts.splice(hero.HyperArts.lastIndexOf(element.value),1)
            }
        }
        else {
            let moveIndex = hero.NoCombos.lastIndexOf(element.value)
            hero.NoCombos.splice(moveIndex,1)
        }
    }
    RenderAllHeroes()
    UpdateDownloadFile()
}

function HeroCheck(heroName){
    RenderHero(heroName)
}

function RenderAllHeroes(){
    RenderHero('Vahn')
    RenderHero('Gala')
    RenderHero('Noa')
}

function RenderHero(heroName){
    let hero = document.querySelector(`#${heroName}`)
    let heroCheck = document.querySelector(`#${heroName}Check`)
    if (!heroCheck.checked){
        hero.classList.add('Hidden')
    } else {
        if (hero.classList.contains("Hidden")){
            hero.classList.remove("Hidden")
        }
    }
    let moveSet = hero.querySelectorAll('.AttackMove')
    moveSet.forEach(move =>{
        move.classList = 'AttackMove'
        jsonObj[heroName].HyperArts.forEach(art =>{
            if (move.value.includes(art)){
                if (art.length < move.value.length){
                    move.classList.add('Hidden')
                }
                else{
                    move.classList = "AttackMove HyperArts"
                }
            }
        })
        jsonObj[heroName].MartialArts.forEach(art =>{
            if (move.value.includes(art)){
                if (art.length < move.value.length){
                    move.classList.add('Hidden')
                }
                else{
                    move.classList = "AttackMove MartialArts"
                }
            }
        })
        jsonObj[heroName].NoCombos.forEach(art =>{
            if (move.value.includes(art) && move.value.length == art.length){
                move.classList = "AttackMove NoCombos"
            }
        })
    })
}

function Get3Move(){
    let result =[]
    let row = ""
    for( i = 0; i < array.length; i++){
        for( j = 0; j < array.length; j++){
            for( k = 0; k < array.length; k++){
                row = array[i] + ", " + array[j] + ", " + array[k] 
                result.push(row)
            }
        }
    }
    return result
}

function Get4Move(){
    let result =[]
    let row = ""
    for( i = 0; i < array.length; i++){
        for( j = 0; j < array.length; j++){
            for( k = 0; k < array.length; k++){
                for( l = 0; l < array.length; l++){
                    row = (array[i] + ", " + array[j] + ", " + array[k] + ", " + array[l])  
                    result.push(row)
                } 
            }
        }
    }
    return result
}

function Get5Move(){
    let result =[]
    let row = ""
    for( i = 0; i < array.length; i++){
        for( j = 0; j < array.length; j++){
            for( k = 0; k < array.length; k++){
                for( l = 0; l < array.length; l++){
                    for( m = 0; m < array.length; m++){
                        row = (array[i] + ", " + array[j] + ", " + array[k] + ", " + array[l] + ", " + array[m])  
                        result.push(row)
                    } 
                } 
            }
        }
    }
    return result
}


function AddMovesToList(characterName, Move, moveCount){
    let heroContainer = document.querySelector(`#${characterName}`)
    let handedness = heroContainer.querySelector('.Handedness').innerHTML
    let moveContainer = heroContainer.querySelector('.MoveContainer.'+moveCount)
    let deconstructedString = Move.split(", ")
    if (deconstructedString[deconstructedString.length-1] != handedness){
        let newPara = document.createElement('p')
        let dataElem = document.createElement('data')
        newPara.value = Move
        newPara.innerHTML = ReplaceWithArrows(Move)
        newPara.classList.add("AttackMove")
        dataElem.innerHTML = characterName
        dataElem.style="display: none;"
        newPara.appendChild(dataElem)
        newPara.addEventListener("click", SetClicked)
        moveContainer.appendChild(newPara)
    }
}

function ReplaceWithArrows(text){
    let newText = ""
    newText = text
    newText = newText.replaceAll('Left', '&larr;')
    newText = newText.replaceAll('Up', `&uarr;`)
    newText = newText.replaceAll('Right', `&rarr;`)
    newText = newText.replaceAll('Down', `&darr;`)
    return newText
}

function UpdateDownloadFile(){
    try {
        let link = document.querySelector("#fileDownload>a")
        link.href = JSONToFile(jsonObj)
        link.download="Legaia_MoveSet.json"
    }
    catch (err){
        console.log("UpdateDownloadFile Failed:: " + err)
    }
}

function GenerateMove(hero){
    let heroObj = jsonObj[hero]
    let heroElem = document.querySelector(`#${hero}`)
    let moveOutput = heroElem.querySelector('.Generated>.MoveOutput')
    let moveConst = heroElem.querySelector('.Constructed>.MoveOutput')
    let allAttacks = []
    heroElem.querySelectorAll('.AttackMove').forEach(element =>{
        allAttacks.push(element.value)
    })
    try {
        let moveSet = heroObj.MartialArts.concat(heroObj.HyperArts)
        // if (moveSet.length <= 0){
        //     throw new Error('MoveSet Given is too short.')
        // }
        let moveSlots = heroElem.querySelector('.MoveCountInput').value
        let moveSetFiltered = allAttacks.filter(e=>{
            if (e.split(', ').length <= moveSlots){
                return e
            }
        })
        let movePrimaryIndex = getRandomInt(moveSetFiltered.length)
        let moveSecondaryIndex = FindMatchingMove(moveSetFiltered, moveSetFiltered[movePrimaryIndex], movePrimaryIndex)
        try{
            if (moveSecondaryIndex == "LIMIT"){
                moveOutput.innerHTML = ReplaceWithArrows(moveSetFiltered[movePrimaryIndex])
                moveConst.innerHTML = 'Cannot find matching pair'
            } else {
                moveOutput.innerHTML= ReplaceWithArrows(CombineMoves(moveSetFiltered[movePrimaryIndex], moveSecondaryIndex, ))
                moveConst.innerHTML = "[" + ReplaceWithArrows(moveSetFiltered[movePrimaryIndex]) + "] , [" + ReplaceWithArrows(moveSecondaryIndex + "]")
            }
        } catch{
            moveConst.innerHTML = 'No Data Found'
        }
    } catch (e){
        moveConst.innerHTML = 'No Data Found ::' + e 
    }
}

function JSONToFile(obj){
    //Converts a JSON string into a 'blob' so it  may be used to download a JSON file.
    const blob = new Blob([JSON.stringify(obj, null, 2)], {
    type: 'application/json',
    });
    return  URL.createObjectURL(blob)
};

function HandleTextChange(){
    try {
        let newObj = JSON.parse(document.querySelector("#fileInput").value)
        //These next values are just being called to check if the jsonObj
        // fits the format that is expected. There should be better validation 
        // methods, but this is simple enough for a simple validation.
        let findVahn = newObj.Vahn
        let findNoa = newObj.Noa
        let findGala = newObj.Gala  
        jsonObj = newObj
        RenderAllHeroes()
    } catch(e){
        console.log('Data entered to JSON field does not match expected format')
    }
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function FindMatchingMove(moveList, move_primary,  primary_index){
    let randNum 
    let comboNew = []
    let primary_last
    let secondary_first
    let RUNAWAY_LIMIT = 500
    let CURRENT_ITERATION = 1
    do {
        randNum  = getRandomInt(moveList.length)
        // console.log(randNum + " " + primary_index)
        comboNew = moveList[randNum].split(', ')
        primary_last = move_primary.split(', ')[move_primary.split(', ').length -1]
        secondary_first = comboNew[0]
        CURRENT_ITERATION++
        if (CURRENT_ITERATION == RUNAWAY_LIMIT){
            return "LIMIT"
        }
    } while (primary_last != secondary_first || randNum == primary_index)
    return comboNew.toString()
}

function CombineMoves(moveA, moveB){
    let moveB_array = moveB.split(",")
    moveB_array.shift()
    return moveA.split(", ") + "," + moveB_array
}


function ManualMove(evt){
    let heroName = evt.target.name
    let heroElem = document.querySelector('#'+heroName)
    let outputField = heroElem.querySelector('.ManualMoveOutput')
    if (outputField.innerHTML == ""){
        if (evt.target.innerHTML == "Clear"){
            outputField.innerHTML = ""
        }else {
            outputField.innerHTML = evt.target.innerHTML
        }
    } else{
        if (evt.target.innerHTML == "Clear"){
            outputField.innerHTML = ""
        }else {
            //MaxMove size is 5
            if (outputField.innerHTML.split(",").length < 5){
                outputField.innerHTML += ", " + evt.target.innerHTML
            }
        }
    }
}

function UpdateMovesWithManual(evt){
    let heroName = evt.target.name
    let heroElem = document.querySelector('#'+heroName)
    let outputField = heroElem.querySelector('.ManualMoveOutput')
    let move = outputField.innerHTML
    if (move == ""){
        return;
    }
    if (evt.target.innerHTML != "Remove"){
        let moveSetName = evt.target.innerHTML
        let hero = jsonObj[heroName]
        let moveSet = hero[moveSetName]
        moveSet.push(move)
    }
    else {
        jsonObj[heroName].MartialArts.forEach(m => {
            if (m.includes(move)){
                jsonObj[heroName].MartialArts.splice(jsonObj[heroName].MartialArts.lastIndexOf(move), 1)
            }
        });
        jsonObj[heroName].HyperArts.forEach(m => {
            if (m.includes(move)){
                jsonObj[heroName].HyperArts.splice(jsonObj[heroName].HyperArts.lastIndexOf(move), 1)
            }
        });
        jsonObj[heroName].NoCombos.forEach(m => {
            if (m.includes(move)){
                jsonObj[heroName].NoCombos.splice(jsonObj[heroName].NoCombos.lastIndexOf(move), 1)
            }
        });
    }
    RenderHero(heroName)
}

function ClearAllMoves(evt){
    let heroName = evt.target.name
    let heroElem = document.querySelector('#'+heroName)
    heroElem.querySelectorAll('.AttackMove').forEach(elem=>{elem.classList = "AttackMove"})
}