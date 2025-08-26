<template>
    <div class="select-item" :style="{ background: `${background}` }">
        <select class="search-select" :style="{ background: `${background}` }" v-model="selectItem">
            <option v-for="item in selectList" :value="item.value" :disabled="item.disabled">{{ item.label }}</option>
        </select>
    </div>
</template>

<script setup>
const props = defineProps({
    selectList: { type: Array, default: [] },
    background: { type: String, default: '#f4f4f4' }
})
const selectItem = defineModel()
</script>

<style lang="scss" scoped>
.select-item {
    display: inline-block;
    border-radius: 8px;
    padding-right: 11px;
    height: 41px;
    font-size: 18px;

    .search-select {
        display: inline-block;
        padding-left: 16px;
        padding-right: 5px;
        font-size: 16px;
        border-radius: 8px;
        background-color: inherit;
        outline: 0;
        border: 0;
        height: 100%;
    }
}

.sx {
    cursor: default;
    border-radius: 8px;
    display: flex;
    font-size: 18px;
    align-items: center;
    padding: 0 16px;
    height: 41px;

    img {
        width: 22px;
        margin-left: 4px;
    }

    span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
}
</style>