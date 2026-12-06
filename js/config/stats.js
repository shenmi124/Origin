function statsDiff(){
    let game = ''
    game += `
    <div style="display: inline-grid; width: 100px">统计</div>
    <br>
    <div style="display: inline-grid; width: 100px">真实时间</div>
    <div style="display: inline-grid; width: 500px">`+formatTime(player.game.time)+`</div>
    <br>
    <div style="display: inline-grid; width: 100px">点击次数</div>
    <div style="display: inline-grid; width: 500px">`+formatWhole(player.data.click)+`</div>
    <br>
    <div style="display: inline-grid; width: 100px">游戏时间</div>
    <div style="display: inline-grid; width: 500px">`+getGametime()[0]+`</div>
    <br>
    <div style="display: inline-grid; width: 100px">游戏阶段</div>
    <div style="display: inline-grid; width: 500px">`+getWorldTime()+`</div>
    <br>`

    let res = ''
    let resU = false
    res += `
    <div style="display: inline-grid; width: 100px">资源</div>
    <div style="display: inline-grid; width: 100px">拥有</div>
    <div style="display: inline-grid; width: 100px">最大</div>
    <div style="display: inline-grid; width: 100px">总计</div>
    <br>`
    for(let i in RESOURCE['main']){
        if(player['resource'][i+'Unlocked']){
            if(RESOURCE['main'][i]['type']!==undefined){
                if(RESOURCE['main'][i]['type']()=='node'){
                    res += `<br>`
                    continue
                }
            }
            resU = true
            res += `
            <div style="display: inline-grid; width: 100px">`+getResourceColorText(i)+`</div>
            <div style="display: inline-grid; width: 100px">`+format(player['resource'][i])+`</div>
            <div style="display: inline-grid; width: 100px">`+format(player['resource'][i+'Best'])+`</div>
            <div style="display: inline-grid; width: 100px">`+format(player['resource'][i+'Total'])+`</div>
            <br>`
        }
    }

    let building = ''
    let buildingU = false
    building += `
    <div style="display: inline-grid; width: 100px">建筑</div>
    <div style="display: inline-grid; width: 100px">拥有</div>
    <br>`
    for(let i in MAIN['building']){
        if(player['building'][i].gte(1)){
            buildingU = true
            let amount = formatWhole(player['building'][i])
            if(MAIN['building'][i]['unique']!==undefined){
                if(MAIN['building'][i]['unique']()){
                    amount = ''
                }
            }
            building += `
            <div style="display: inline-grid; width: 100px">`+MAIN['building'][i]['name']()+`</div>
            <div style="display: inline-grid; width: 100px">`+amount+`</div>
            <br>`
        }
    }

    let workshop = ''
    let workshopU = false
    workshop += `
    <div style="display: inline-grid; width: 100px">工坊</div>
    <div style="display: inline-grid; width: 100px">拥有</div>
    <br>`
    let br = 0
    for(let i in CIVICS['workshop']){
        if(player['workshop'][i]){
            workshopU = true
            br++
            let hbr = ''
            if(br%5==0){
                hbr = '<br>'
            }
            let color = ''
            if(CIVICS['workshop'][i]['keep']!==undefined){
                if(CIVICS['workshop'][i]['keep']()){
                    color = 'rgb(186, 0, 192)'
                }
            }
            workshop += `
            <div style="display: inline-grid; width: 100px; color: `+color+`">`+CIVICS['workshop'][i]['name']()+`</div>
            `+hbr
        }
    }

    if(!resU){res = ''}
    if(!buildingU){building = ''}
    if(!workshopU){workshop = ''}
	getByID('statsSubtab', game+'<br>'+res+'<br>'+building+'<br>'+workshop)
}