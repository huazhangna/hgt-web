<template>
    <div class="item">
        <div class="info">
            <h3>{{ positionItem.title ? positionItem.title : positionItem.name }}</h3>
            <div class="sub">
                {{ positionItem.sub }}
            </div>
        </div>
        <!-- <div class="record">
            <div @click="$router.push('/compsystem/position/record/2?qt=seeme')">
                <h3>{{ positionItem.seeMe }}</h3>
                <span class="uselink">看过我</span>
            </div>
            <div @click="$router.push('/compsystem/position/record/2?qt=dialog')">
                <h3>{{ positionItem.dialog }}</h3>
                <span class="uselink">沟通过</span>
            </div>
            <div @click="$router.push('/compsystem/position/record/2?qt=wait')">
                <h3>{{ positionItem.wait }}</h3>
                <span class="uselink">感兴趣</span>
            </div>
        </div> -->
        <template v-if="positionItem.status !== undefined">
            <!-- <div v-if="positionItem.status == 0" class="status wait">
                待开放
            </div> -->
            <div v-if="positionItem.status == 1" class="status open">
                开放中
            </div>
            <!-- <div v-if="positionItem.status == 2" class="status failure">
                审核失败
            </div> -->
            <div v-if="positionItem.status == 4" class="status close">
                已关闭
            </div>
            <!-- <div v-if="positionItem.status == 4" class="status lost">
                已失效
            </div> -->
        </template>
        <div class="operation-box">
         
            <!-- <span class="uselink" @click="delItem" v-show="[4].includes(positionItem.status)">删除</span> -->
            <span class="uselink" @click="openEdit" v-show="[1, 4].includes(positionItem.status)">编辑</span>
            <!-- <span class="uselink" v-show="[2, 4].includes(positionItem.status)">重发</span> -->
            <!-- <span class="uselink" @click="delItem" v-show="[2].includes(positionItem.status)">删除</span> -->
            <span class="uselink" @click="open(positionItem)" v-show="[4].includes(positionItem.status)">打开</span>
            <span class="uselink" @click="open(positionItem)" v-show="[1].includes(positionItem.status)">关闭</span>
            <span class="uselink" @click="openDetail">预览</span>
            <span class="uselink">
                <el-dropdown trigger="click" placement="bottom">
                    <span class="el-dropdown-link uselink">
                        ···
                    </span>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item @click="delItem">删除</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </span>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    positionItem: { default: {}, type: Object }
})
const emit = defineEmits(['open-edit', 'open', 'open-detail', 'start-del'])

const openEdit = () => {
    emit('open-edit', 1)
}
const openDetail = () => {
    emit('open-detail', 1)
}
const delItem = () => {
    emit('start-del', 1)
}
const open = (positionItem) => {
    emit('open', positionItem)
}
</script>

<style lang="scss" scoped>
.item {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    height: 122px;
    padding: 0 23px;

    border-radius: 16px;
    background-color: #fff;

    .info {
        flex: 2;
        display: flex;
        flex-direction: column;
        align-items: start;

        h3 {
            font-size: 20px;
        }

        .sub {
            font-size: 16px;
        }
    }

    .record {
        flex: 1;
        display: flex;
        justify-content: center;
        height: 100%;
        gap: 30px;

        div {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            h3 {
                font-size: 20px;
            }

            span {
                font-size: 18px;
                color: #666666;
            }
        }
    }

    .status {
        flex: .8;
        display: flex;
        gap: 4px;
        justify-content: center;
        align-items: center;

        &::before {
            display: block;
            content: '';
            width: 9px;
            height: 9px;
            background-color: transparent;
            border-radius: 50%;
        }

        &.open::before {
            background-color: #27C840;
            box-shadow: 0px 0px 3px #27C840;
        }

        &.wait::before {
            background-color: #FF8D28;
            box-shadow: 0px 0px 3px #FF8D28;
        }

        &.lost::before {
            background-color: #666666;
            box-shadow: 0px 0px 3px #666666;
        }

        &.failure::before {
            background-color: #ff383c;
            box-shadow: 0px 0px 3px #ff383c;
        }

        &.close::before {
            background-color: #666666;
            box-shadow: 0px 0px 3px #666666;
        }
    }

    .operation-box {
        flex: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        gap: 24px;

        span {
            font-size: 18px;
        }
    }
}
</style>