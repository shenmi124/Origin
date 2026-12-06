var MainAction = {
    wakeUp: {
        name(){return '醒来'},
        onClick(){
            if(player.stage.story.eq(0)){
                player.stage.story = n(1)
                addLog('你的记忆严重受损,只记得自己是一位尚有名气的炼金师')
                addLog('当时,你所在的王国倾尽了庞大的资源供你制作一种名为伟大著作的炼金物品')
                addLog('传说中,伟大著作是与神明交流的唯一途径,虽然没人知道这是真是假')
                addLog('但与历朝君主一样,你的君主同样不愿老去')
                addLog('于是委托了你对伟大著作进行炼金研究')
                addLog('出于丰厚的酬劳和对魔法本源的好奇心,你果断接下了这个对你百利而无一害的委托...')
                addLog('之后的事情你想不起来了,周遭空无一人,也许你需要先休息一下')
                addLog('', '', ()=>{player.stage.story = n(2)})
            }
        },
        tooltip(){return '从地上爬起'},
        unlocked(){return player.stage.story.eq(0)},
    },
    observe: {
        name(){return '观察'},
        onClick(){
            if(player.stage.story.eq(2)){
                player.stage.story = n(3)
                addLog('你在一片森林中,树林繁茂,一眼望去没有人类存在过的痕迹')
                addLog('但好在没走两步你便发现了一间木屋,只是看起来很久没有人居住而且严重破损了')
                addLog('', '', ()=>{player.stage.story = n(4); getStage()})
            }
        },
        tooltip(){return '观察四周'},
        unlocked(){return player.stage.story.eq(2)},
    },
    repairCabin: {
        name(){return '修理木屋'},
        onClick(){
            if(player.stage.story.eq(4)){
                player.stage.story = n(5)
                addLog('你花了一些功夫才将木屋修理好')
                addLog('你躺在床上,终于可以休息一会了')
                addLog('木屋里有一些风干并储存好的食物,够你吃一段时间了')
                addLog('修补木屋的过程中你尝试用了一些小的魔法,却发现你身体里连魔力都没有')
                addLog('你开始怀疑你的记忆是不是出了什么差错...')
                addLog('你需要进行一些研究')
                addLog('', '', ()=>{player.stage.story = n(6)})
            }
        },
        canClick(){return player.resource.wood.gte(10)},
        tooltip(){return '你需要10个木头修理木屋'},
        unlocked(){return player.stage.story.eq(4)},
    },
}

function forecastActionTime(){
    return false
}