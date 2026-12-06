let TICKWIDTH
let MID

function getBr(){
	let width = document.getElementById('game').offsetWidth-document.getElementById('leftColumn').offsetWidth-450-48
	if(width!==TICKWIDTH){
		MID = Math.floor(width/206)
		if(width<=618){
			MID = Math.floor((width+450)/206)
		}
		if(width<=618 && (TICKWIDTH==undefined || TICKWIDTH>618)){
			Open('loadRightColumn', 'block')
			Close('rightColumn')
			getByID('loadRightColumn', document.getElementById('rightColumn').innerHTML)
			getByID('rightColumn', '')
		}else if(width>=618 && (TICKWIDTH==undefined || TICKWIDTH<618)){
			Open('rightColumn')
			Close('loadRightColumn')
			getByID('rightColumn', document.getElementById('loadRightColumn').innerHTML)
			getByID('loadRightColumn', '')
		}
		TICKWIDTH = width
		document.getElementById('midColumn').style.width = MID*206+16 + 'px'
	}

	let u = false
	for(let maini in MainActionData){
		let br = -1
		for(let i in MAIN[maini]){
			let unlocked = true
			if(MAIN[maini][i]['unlocked']!==undefined){
				unlocked = MAIN[maini][i]['unlocked']()
			}
			if(unlocked){
				br += 1
			}
			if(br>=0){
				getByID(MainActionData[maini]['id']()+"TextID", (u ? '<br><br>' : '')+MainActionData[maini]['name']()+'<br>')
			}else{
				getByID(MainActionData[maini]['id']()+"TextID", '')
			}
			if(br%MID===0 && br!==0){
				document.getElementById(i+maini+'BrID').style.display = ''
			}else{
				document.getElementById(i+maini+'BrID').style.display = 'none'
			}
		}
		u = true
	}

	let br = -1
	for(let i in CIVICS['workshop']){
		let unlocked = true
		let preliminary = true
		if(CIVICS['workshop'][i]['unlocked']!==undefined){
			unlocked = CIVICS['workshop'][i]['unlocked']()
		}
		if(CIVICS['workshop'][i]['preliminary']!==undefined){
			for(let ip in CIVICS['workshop'][i]['preliminary']()){
				preliminary = preliminary && player.workshop[CIVICS['workshop'][i]['preliminary']()[ip]]
			}
		}
		if(!WORKSHOPBOUGHT){
			if(unlocked && preliminary && !player['workshop'][i]){
				br += 1
			}
		}else{
			if(unlocked && player['workshop'][i]){
				br += 1
			}
		}
		if(br%MID===0 && br!==0){
			document.getElementById(i+'workshopBrID').style.display = ''
		}else{
			document.getElementById(i+'workshopBrID').style.display = 'none'
		}
	}
}

function systemDiff(){
	getEfficientValue()

	for(let i in efficient){
		let color = ''
		if(n(getEfficient(i)).lt(1)){
			color = 'red'
		}
		getByID(i+'Efficient','<span style="color: '+color+'">'+formatScientific(n(getEfficient(i)).mul(100), 1)+'%</span>')
		if(efficient[i]['unlocked']()){
			document.getElementById(i+'EfficientID').style.visibility = ''
		}else{
			document.getElementById(i+'EfficientID').style.visibility = 'hidden'
		}
	}

	statsDiff()
}

function dataDiff(){
	systemDiff()
	gameDiff()

	for(let i in MAIN['action']){
		if(getActionCanClick(i)){
			removeCss("action"+i+"ButtonID",'complete')
			document.getElementById("action"+i+"ButtonID").disabled = false
		}else{
			addedCss("action"+i+"ButtonID",'complete')
			document.getElementById("action"+i+"ButtonID").disabled = true
		}
	}
	
	for(let i in MAIN['craft']){
		if(getCraftCanClick(i)){
			removeCss("craft"+i+"ButtonID",'complete')
			document.getElementById("craft"+i+"ButtonID").disabled = false
		}else{
			addedCss("craft"+i+"ButtonID",'complete')
			document.getElementById("craft"+i+"ButtonID").disabled = true
		}
	}

	for(let id in MAIN['building']){
		let resCan = true
		let cappedCan = true
		for(let i in MAIN['building'][id]['cost']){
            let res = getBuildCost(id, i)
			if(RESOURCE['main'][i]['capped']!==undefined){
				if(n(getResourceCapped(i)).lt(res)){
					addedCss(id+"BuildingButtonID", 'capped')
					cappedCan = false
				}
			}
			if(n(player['resource'][i]).lt(res)){
				addedCss(id+"BuildingButtonID", 'res')
				resCan = false
			}
		}
		if(cappedCan){
			removeCss(id+"BuildingButtonID", 'capped')
		}
		if(resCan){
			removeCss(id+"BuildingButtonID", 'res')
		}
	}

	for(let id in CIVICS['workshop']){
		if(!WORKSHOPBOUGHT){
			let resCan = true
			let cappedCan = true
			removeCss(id+"WorkshopButtonID", 'bought')
			for(let i in CIVICS['workshop'][id]['cost']){
				let res = n(CIVICS['workshop'][id]['cost'][i]())
				if(RESOURCE['main'][i]['capped']!==undefined){
					if(n(getResourceCapped(i)).lt(res)){
						addedCss(id+"WorkshopButtonID", 'capped')
						cappedCan = false
					}
				}
				if(n(player['resource'][i]).lt(res)){
					addedCss(id+"WorkshopButtonID", 'res')
					resCan = false
				}
			}
			if(cappedCan){
				removeCss(id+"WorkshopButtonID", 'capped')
			}
			if(resCan){
				removeCss(id+"WorkshopButtonID", 'res')
			}
		}else{
			addedCss(id+"WorkshopButtonID", 'bought')
			removeCss(id+"WorkshopButtonID", 'capped')
			removeCss(id+"WorkshopButtonID", 'res')
		}
	}
}

var RESOURCEUNLOCKEDTIMES = 0
function intervalID(){
	dataDiff()
	getTmpValue()

	for(let i in TABBUTTON){
		let unlocked = true
		if(TABBUTTON[i]['unlocked']!==undefined){
			unlocked = TABBUTTON[i]['unlocked']()
		}
		unlockedLoad(i+'TabButton', unlocked)
		if(TABBUTTON[i]['subtab']!==undefined){
			let allSubUnlocked = false
			for(let is in TABBUTTON[i]['subtab']){
				let subUnlocked = true
				if(TABBUTTON[i]['subtab'][is]['unlocked']!==undefined){
					subUnlocked = TABBUTTON[i]['subtab'][is]['unlocked']()
				}
				allSubUnlocked = allSubUnlocked || subUnlocked
				unlockedLoad(is+'SubtabID', subUnlocked)
			}
			if(!allSubUnlocked){
				unlockedLoad(i+'SubtabBr', false)
				unlockedLoad(i+'SubtabTop', false)
			}
		}
	}

	RESOURCEUNLOCKEDTIMES = 0
	for(let i in RESOURCE['main']){
		resourceUpdate(i)
		getResourceID(i)
	}

	for(let i in MAIN['action']){
		let unlocked = true
		if(MAIN['action'][i]['unlocked']!==undefined){
			unlocked = MAIN['action'][i]['unlocked']()
		}
		unlockedLoad(i+'LoadAction', unlocked)
	}

	for(let i in MAIN['building']){
		let unlocked = true
		if(MAIN['building'][i]['unlocked']!==undefined){
			unlocked = MAIN['building'][i]['unlocked']()
		}
		for(let res in tmp.main.building[i].effect?.gain){
			for(let operator in tmp.main.building[i].effect?.gain[res]){
				if(operator=='sub'){
					CheckBuildAllocation(i, res)
				}
			}
		}
		unlockedLoad(i+'LoadBuilding', unlocked)
	}
	
	for(let i in MAIN['largeBuilding']){
		largeBuildingUpdate(i)
		let unlocked = true
		if(MAIN['largeBuilding'][i]['unlocked']!==undefined){
			unlocked = MAIN['largeBuilding'][i]['unlocked']()
		}
		for(let res in tmp.main.largeBuilding[i].effect?.gain){
			for(let operator in tmp.main.largeBuilding[i].effect?.gain[res]){
				if(operator=='sub'){
					CheckLargeBuildAllocation(i, res)
				}
			}
		}
		getByID('buildingSpeed', format(getBuildingSpeed()))
		getLargeBuildingID(i)
		unlockedLoad(i+'LoadLargeBuilding', unlocked)
	}

	for(let i in MAIN['craft']){
		let unlocked = true
		if(MAIN['craft'][i]['unlocked']!==undefined){
			unlocked = MAIN['craft'][i]['unlocked']()
		}
		unlockedLoad(i+'LoadCraft', unlocked)
	}

	for(let i in CIVICS['citizens']){
		let unlocked = true
		if(CIVICS['citizens'][i]['unlocked']!==undefined){
			unlocked = CIVICS['citizens'][i]['unlocked']()
		}
		CheckCitizensAllocation(i)
		unlockedLoad(i+'LoadCitizens', unlocked)
	}

	for(let i in CIVICS['jobs']){
		let unlocked = true
		if(CIVICS['jobs'][i]['unlocked']!==undefined){
			unlocked = CIVICS['jobs'][i]['unlocked']()
		}
		unlockedLoad(i+'LoadCitizenJobs', unlocked && n(getUnemployedJobs(i)).gt(0))
	}

	for(let i in CIVICS['workshop']){
		let unlocked = true
		let preliminary = true
		let bought = !player['workshop'][i]
		if(CIVICS['workshop'][i]['unlocked']!==undefined){
			unlocked = CIVICS['workshop'][i]['unlocked']()
		}
		if(CIVICS['workshop'][i]['preliminary']!==undefined){
			for(let ip in CIVICS['workshop'][i]['preliminary']()){
				preliminary = preliminary && player.workshop[CIVICS['workshop'][i]['preliminary']()[ip]]
			}
		}
		if(WORKSHOPBOUGHT){
			bought = !bought
			unlocked = true
			preliminary = true
		}
		unlockedLoad(i+'LoadWorkshop', unlocked && preliminary && bought)
	}

	for(let i in efficient){
		efficientValue[i] = getEfficient(i)
	}

	getBr()
}

function renderInterval(){
	
}

function calculateInterval(){

}

var visibilityState = true
var T = new Date()
var TIMESTART = new Date()
var OFFLINETIME = new Date()
var REALTIME = 0.05
var DIFF = 0.05

setInterval(function(){
	for(let i in settings){
		if(settings[i]['effect']!==undefined){
			settings[i]['effect']()
		}
	}
}, 50)

const timerWorker = createTimerWorker()
timerWorker.addEventListener('message', function(e) {
    if(e.data.loop==='main'){
        //if(isPaused){return}
        const periods = e.data.periods

		if(periods!==1){
			console.log('处理帧数: '+periods)
		}
        for(let i = 0; i < periods; i++){
			DIFF = n(REALTIME).mul(player.data.devSpeed)
            intervalID()
        }
    }
})

function startGameLoop(fps = 20){
    timerWorker.postMessage({
        loop: 'start',
        period: 1000 / fps
    })
	REALTIME = 1 / fps
}

function stopGameLoop(){
    timerWorker.postMessage({
        loop: 'clear'
    })
}

document.addEventListener('visibilitychange', function(){
	if(document.visibilityState==='visible'){
		stopGameLoop()
		startGameLoop()
	}else if(document.visibilityState==='hidden'){
		stopGameLoop()
		startGameLoop(1)
	}
})