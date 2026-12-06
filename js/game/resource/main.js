var ResourceMain = {
    citizens: {
        name(){return "居民"},
        color(){return '#000'},
        capped(){return n(0)},
        effect: [
            {
                type(){return 'gain'},
                formula(){return 'sub'},
                resource(){return 'food'},
                value(){return n(1)},
            },
        ],
        unlocked(){return getResourceUnlocked('citizens')},
    },
    groupNode: {
        type(){return 'node'},
        unlocked(){return getResourceUnlocked('citizens')},
    },

    research: {
        name(){return "研究"},
        color(){return 'rgb(0 143 255)'},
        gain(){return n(0)},
        capped(){return n(50)},
        unlocked(){return getResourceUnlocked('research')},
        unlockAction(){
            addLog('已解锁“文明”标签页以及其中的子页面“研究”,位于“行动”标签页的右侧', 'red')
        }
    },
    researchNode: {
        type(){return 'node'},
        unlocked(){return getResourceUnlocked('research')},
    },

    food: {
        name(){return "食物"},
        color(){return '#cf7004'},
        capped(){return n(50)},
        gain(){return n(0)},
        unlocked(){return getResourceUnlocked('food')},
    },
    wood: {
        name(){return "木材"},
        color(){return 'rgb(180,144,90)'},
        gain(){return n(0)},
        capped(){return n(50)},
        unlocked(){return getResourceUnlocked('wood')},
    },
    stone: {
        name(){return "石材"},
        color(){return '#666'},
        gain(){return n(0)},
        capped(){return n(50)},
        unlocked(){return getResourceUnlocked('stone')},
    },

    node: {
        type(){return 'node'},
        unlocked(){return true},
    },
    disableUnlocked: {
        name(){return "不可解锁资源"},
        color(){return '#000'},
        gain(){return n(0)},
        unlocked(){return false},
    },
    devSpeed: {
        name(){return "测试速度"},
        color(){return '#000'},
        amount(){return player.data.devSpeed},
        unlocked(){return player.data.devSpeed.neq(1)},
    },
    test: {
        name(){return "测试"},
        color(){return '#000'},
        gain(){return n(0)},
        unlocked(){return false},
    },
}