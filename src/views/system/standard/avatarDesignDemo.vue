<!--
 * @Author: wangteng wangteng@suitbim.com
 * @Date: 2023-04-13 09:53:25
 * @LastEditors: wangteng wangteng@suitbim.com
 * @LastEditTime: 2023-04-25 14:22:11
 * @FilePath: \suit-admin\src\views\system\standard\avatarDesignDemo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <h3 id="17">17.头像设计</h3>
    <h4>
      顶部导航头像尺寸24px*24px、列表头像尺寸32px*32px、注销卡片头像尺寸68px*68px、头像区分男女默认使用男士头像。
    </h4>
    <div class="button-card divide">
      <div class="button-card-button-area">
        <div class="smallAvatarContainer">
          <img
            src="../../../assets/img/maleUser.png"
            alt=""
            style="width: 24px; height: 24px"
          />
        </div>
        <div class="smallAvatarContainer">
          <img
            src="../../../assets/img/femaleUser.png"
            alt=""
            style="width: 24px; height: 24px"
          />
        </div>
      </div>
      <div class="button-card-text-area">顶部导航头像</div>
    </div>
    <div class="button-card">
      <div class="button-card-button-area">
        <div class="bigAvatarContainer">
          <img
            src="../../../assets/img/maleUser1.png"
            alt=""
            style="width: 32px; height: 32px"
          />
        </div>
        <div class="bigAvatarContainer">
          <img
            src="../../../assets/img/femaleUser1.png"
            alt=""
            style="width: 32px; height: 32px"
          />
        </div>
      </div>
      <div class="button-card-text-area">列表头像</div>
    </div>
    <div class="button-card">
      <div class="button-card-button-area" style="padding: 60px 40px;">
        <div class="maxAvatarContainer">
          <img
            src="../../../assets/img/maleUser2.png"
            alt=""
            style="width: 68px; height: 68px"
          />
        </div>
        <div class="maxAvatarContainer">
          <img
            src="../../../assets/img/femaleUser2.png"
            alt=""
            style="width: 68px; height: 68px"
          />
        </div>
      </div>
      <div class="button-card-text-area">注销卡片头像</div>
    </div>

    <div class="button-card" style="margin-left: 20px;">
      <div class="button-card-button-area" style="padding: 15px 40px;">
        <div class="menu"> 
             <div class="name">
                <div class="header">
                  <img src="/src/assets/img/maleUser2.png">
                </div>
                <div>
                  <p class="username">王小虎</p>
                </div>
             </div>
             <div class="footer">
                <div class="changepas">
                  <p><img class="logout" src="/src/assets/img/audit.png" alt="">修改密码</p>
                </div>
                <div class="logoutname">
                  <p><img class="logout" src="/src/assets/img/layOut.png" alt="">{{ $t('navbar.logout') }}</p>
                </div>
             </div>
            </div>
      </div>
      <div class="button-card-text-area">用户个人信息头像</div>
    </div>

  </div>
</template>
<script lang="ts">
export default {
  name: 'avatarDesignDemo'
};
</script>
<script setup lang="ts">
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.divide {
  margin-right: 20px;
}
#cancleCard{
  position: relative;
  top: -118px;
}
.maxAvatarContainer {
  display: inline-block;
  width: 120px;
  height: 120px;
  background: var(--el-color-primary);
  border-radius: 7px 7px 7px 7px;
  margin-right: 40px;
  padding: 27px;
}
.smallAvatarContainer {
  display: inline-block;
  width: 70px;
  height: 70px;
  background: var(--el-color-primary);
  border-radius: 7px 7px 7px 7px;
  margin-right: 10px;
  padding: 23px;
}
.bigAvatarContainer {
  display: inline-block;
  position: relative;
  width: 70px;
  height: 70px;
  background: var(--el-color-primary);
  border-radius: 7px 7px 7px 7px;
  margin-right: 10px;
  padding: 0px;
  img{
    position: absolute;
    top: calc(50% - 16px);
    left: calc(50% - 16px);
  }
}
.button-card {
  width: calc((100% - 20px)/2);
  border-radius: 4px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  display: inline-block;
  margin-bottom: 20px;
}
.button-card-button-area {
  border-bottom: 1px solid var(--el-border-color-lighter);
  padding: 30px 40px;
}
.button-card-text-area {
  padding: 20px 40px;
  font-size: 14px;
}
</style>