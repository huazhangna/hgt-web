<template>
    <div class="counse">
        <div class="base-user-box">
            <div>111</div>
            <div>122</div>
        </div>        
    </div>

</template>

<script setup>

</script>

<style lang="scss" scoped>
    .counse{
        padding: 20px 30px;

    .base-user-box {
        position: relative;
        z-index: 1;
        display: flex;

        justify-content: space-between;
        padding: 32px 32px;
        padding-top: 48px;
        border-radius: 20px;
        align-items: center;
        flex-shrink: 0;
        height: 402px;
        background-color: #f2f2f2;

        .tap-box {
            display: flex;
            align-items: center;
            gap: 8px;
            position: absolute;
            top: 32px;
            right: 0;

            .master {
                flex-shrink: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                gap: 3px;
                color: #fff;
                width: 110px;
                height: 38px;
                background: rgba(0, 0, 0, 0.00);
                border-radius: 28px;
                box-shadow: 3px 4px 4px 0px #000000, -3px -4px 4px 0px #404040;

                img.pen {
                    width: 14px;
                    height: 19px;
                }
            }

            .edit {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 52px;
                height: 40px;
                background: #080909;
                border-radius: 40px 0px 0px 40px;

                img.edit-icon {
                    width: 17px;
                    height: 17px;
                }
            }
        }

        &::after {
            position: absolute;
            z-index: -1;
            top: 0;
            left: 0;
            height: 0;
            content: '';
           // display: block;
            width: 100%;
            height: 280px;
            background: linear-gradient(180deg, #212528, #434a50 95%);
            border-radius: 20px;
          
           
           
        }




    

    }
}
</style>