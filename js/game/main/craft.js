let MainCraft = {
    research: {
        name(){return '研究'},
        gain(){return [n(0.05), n(0.05)]},
        onClick(){
            let gain = n(MAIN['craft']['research']['gain']()[0]).add(n(Math.random()).mul(MAIN['craft']['research']['gain']()[1]))
            gainResource('research', gain)
        },
        unlocked(){return player.stage.story.gte(6)},
    },
    collectFood: {
        name(){return '采集食物'},
        gain(){return [n(1), n(1)]},
        onClick(){
            let gain = n(MAIN['craft']['collectFood']['gain']()[0]).add(n(Math.random()).mul(MAIN['craft']['collectFood']['gain']()[1]))
            gainResource('food', gain)
        },
        unlocked(){return player.stage.story.gte(8)},
    },
    collectWood: {
        name(){return '采集木头'},
        gain(){return [n(0.5), n(0.5)]},
        onClick(){
            let gain = n(MAIN['craft']['collectWood']['gain']()[0]).add(n(Math.random()).mul(MAIN['craft']['collectWood']['gain']()[1]))
            gainResource('wood', gain)
        },
        unlocked(){return player.stage.story.gte(4)},
    },
    collectStone: {
        name(){return '采集石头'},
        gain(){return [n(0.25), n(0.25)]},
        onClick(){
            let gain = n(MAIN['craft']['collectStone']['gain']()[0]).add(n(Math.random()).mul(MAIN['craft']['collectStone']['gain']()[1]))
            gainResource('stone', gain)
        },
        unlocked(){return player.stage.story.gte(8)},
    },
}