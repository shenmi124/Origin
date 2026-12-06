let efficient = {
    happiness: {
        name(){return '幸福'},
        tooltip(){return '幸福是决定居民工作效率的主要影响之一<hr><grey>幸福会影响村民的基础效率<br>幸福大于100%时居民会食用更多的食物</grey>'},
        unlocked(){return getResourceUnlocked('citizens')},
    },
    stability: {
        name(){return '稳定'},
        tooltip(){return '稳定代表了一个文明的稳定程度<hr><grey>稳定小于100%时居民将有概率在任意时刻离你而去</grey>'},
        unlocked(){return getResourceUnlocked('citizens')},
    }
}

function getWorkshopHappiness(){
    let value = n(0)
    for(let i in tmp.civics.workshop){
        if(tmp.civics.workshop[i]?.special?.happiness?.value.getValue().neq(0) && player.workshop[i]){
            if(tmp.civics.workshop[i]?.special?.happiness?.formula=='add'){
                value = value.add(tmp.civics.workshop[i].special.happiness.value.getValue())
            }else if(tmp.civics.workshop[i]?.special?.happiness?.formula=='sub'){
                value = value.sub(tmp.civics.workshop[i].special.happiness.value.getValue())
            }
        }
    }
    return value
}

function getWorkshopStability(){
    let value = n(0)
    for(let i in tmp.civics.workshop){
        if(tmp.civics.workshop[i]?.special?.stability?.value.getValue().neq(0) && player.workshop[i]){
            if(tmp.civics.workshop[i]?.special?.stability?.formula=='add'){
                value = value.add(tmp.civics.workshop[i].special.stability.value.getValue())
            }else if(tmp.civics.workshop[i]?.special?.stability?.formula=='sub'){
                value = value.sub(tmp.civics.workshop[i].special.stability.value.getValue())
            }
        }
    }
    return value
}

let efficientValue = {}
function getEfficientValue(){
    for(let type in efficient){
        let base = n(100)
        for(let i in efficient[type]){
            if(i=="tooltip" || i=="name" || i=="unlocked"){
                continue
            }
            let act = true
            if(efficient[type][i]['active']!==undefined){
                act = efficient[type][i]['active']()
            }
            if(act){
                base = base.add(efficient[type][i]['effect']())
            }
        }
        efficientValue[type] = base.max(1).div(100)
    }
}

function getEfficient(id){
    return n(efficientValue[id])
}