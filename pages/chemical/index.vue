<template>
	<view class="box">
    <view class="topContainer">
      <image :src="loginTop" class="topImg" mode="widthFix"></image>
      <image :src="loginPic" class="topPic" mode="widthFix"></image>
    </view>

    <view class="main">
      <view class="header">
        <view class="titleFirst">
          你好~<br/>欢迎来到危化品全生命周期管理平台</view>
      </view>
      <view>
        <u--form :model="form" ref="uForm" class="form" >
          <u-form-item>
			  <u-input v-model="form.username" :customStyle="userFocused? inputStyle:outputStyle" placeholder="请输入用户名" @focus="focusUser()"/>
		  </u-form-item>
          <u-form-item>
            <u-input v-model="form.password" :customStyle="codeFocused? inputStyle:outputStyle" :password="codeType === 'password'" placeholder="请输入密码" @focus="focusCode()">
			  <template slot="suffix">
			  	<u-icon :name="codeType == 'password'?'eye-fill':'eye-off'" color="#999" size="20" @tap.stop="viewCode()"></u-icon>
			  </template>
            </u-input>
          </u-form-item>
		  <view class="switch-box">
		  	<u-switch v-model="saveAccount" size="18" @change="switchChange"></u-switch>
		  	<text>记住密码</text>
		  </view>
          <u-form-item style="margin-top: 10px">
            <u-button class="loginBtn" :loading="isLogining" @click="Login" type="primary">登录</u-button>
			<view class="backBtn" @click="back">返回主页</view>
          </u-form-item>
        </u--form>
      </view>
    </view>
    <view class="footer">
      当前版本：2.0
    </view>
	</view>
</template>

<script>
	import {login,getLastApp} from '../../api/chemical/index.js';
	import store from '@/store/index.js'
  import loginTop from '../../static/loginBg.png'
  import loginPic from '../../static/loginPic.png'
	export default {
		data() {
			return {
        loginTop: loginTop,
        loginPic: loginPic,
        userFocused: false,
        codeFocused: false,
		outputStyle:{
			padding: '15px 20px',
			borderRadius: '99px',
			background: '#f5f5f5',
			boxShadow: '0px -6px 10px rgba(255, 255, 255, 1), 0px 4px 15px rgba(0, 0, 0, 0.1)'
		},
		inputStyle:{
			padding: '15px 20px',
			borderRadius: '99px',
			background: '#fff',
			borderWidth: '1px',
			boxShadow: '0px -6px 10px rgba(255, 255, 255, 1), 0px 4px 15px rgba(0, 0, 0, 0.1), 0px 3px 6px rgba(0, 0, 0, 0.1) inset'
		},
				form: {
					username: '',
					password: '',
          code: '',
          uuid: ''
				},
				type: '',
				codeType: 'password',
				isLogining: false,
				saveAccount: false
			}
		},
		onShow() {
			wx.hideHomeButton()
			if (uni.getStorageSync('name') && uni.getStorageSync('pwd')) {
				console.log(uni.getStorageSync('name'))
			} else {
				uni.clearStorageSync();
				uni.clearStorage();
			}
			if (uni.getStorageSync('isSave')) {
				this.saveAccount = true
				this.form.username = uni.getStorageSync('name') || ''
				this.form.password = uni.getStorageSync('pwd') || ''
			}
		},
		onLoad() {
		},
		methods: {
      base64Encode(e) {
          const utf8Bytes = unescape(encodeURIComponent(e));
          const array = new Uint8Array(utf8Bytes.length);
          for (let i = 0; i < utf8Bytes.length; i++) {
            array[i] = utf8Bytes.charCodeAt(i);
          }
          return wx.arrayBufferToBase64(array);
        },
		switchChange(e) {
			this.saveAccount = e
			uni.setStorageSync('isSave', this.saveAccount)
		},
		back(){
			uni.redirectTo({
			  url: '/pages/index/index'
			})
		},
			Login(){
        if(this.form.username == ''){
          uni.showToast({
            title: '请输入用户名',
            duration: 1000
          })
          return
        }
        if(this.form.password == ''){
          uni.showToast({
            title: '请输入密码',
            duration: 1000
          })
          return
        }
				this.isLogining = true;
        // this.form.password = this.base64Encode(this.form.password)
        const {username,password,code,uuid} = this.form
        const data = {username,password,code,uuid}
        data.password = this.base64Encode(data.password)
        uni.removeStorageSync('tk');
				login(data).then(res => {
					if (res.code === 200) {
						this.isLogining = false;
						uni.setStorageSync("name", this.form.username);
						uni.setStorageSync("pwd", this.form.password);
						uni.setStorageSync("tk", res.data.token);
						uni.setStorageSync("uid",res.data.id);
						uni.setStorageSync('user', res.data);
						this.$store.commit('setRoleId', 'user_chemical');
						uni.switchTab({
							url: '/pages/chemical/firstPage/firstPage'
						  })
					}else{
						uni.showToast({
							icon: "none",
							title: res.message
						});
						this.form.password = '';
						this.isLogining = false;
					}
				}).catch(err=>{
          this.form.password = '';
					this.isLogining = false;
				})
			},


      focusUser(){
        this.userFocused = true
        this.codeFocused = false
      },
      focusCode(){
        this.codeFocused = true
        this.userFocused = false
      },
	  viewCode() {
	  	this.codeType = this.codeType === 'password' ? 'text' : 'password';
	  
	  	this.focusCode()
	  	this.$nextTick();
	  }
		}
	}
</script>

<style scoped lang="scss">
.box{
	width: 100%;
	height: 100vh;
  background: #f5f5f5;
	display: flex;
	flex-direction: column;
}
.topContainer {
  position: relative; /* 新增容器，并设置相对定位 */
  width: 100%;
}

.topImg{
  width: 100%;
}
.topPic{
  width: 80%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translate(-50%, -50%)
  }
  50% {
    transform: translate(-50%, calc(-50% + 15rpx))
  }
}

.main{
  width: 100%;
  margin-top: 24rpx;
  padding: 0 40rpx;
  box-sizing: border-box;
}

.header {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.footer{
  width: 100%;
  position: fixed;
  bottom: 24rpx;
  text-align: center;
  font-size: 22rpx;
  color: #999;
}
.titleFirst{
  width: 90%;
	font-size: 34rpx;
  line-height: 1.5;
  font-weight: bold;
  letter-spacing: 2px;
	color: #333;
}

.titleSecond{
	text-align: center;
	font-size: 19px;
	color: #fff;
	margin-top: 10px;
}
::v-deep .u-form {
		margin-top: 40rpx;
	}
	
	.switch-box{
		display: flex;
		align-items: center;
		margin: 15rpx 0;
		padding-left: 15rpx;
		
		text{
			margin-left: 20rpx;
		}
	}

	::v-deep .u-input {
		transition: box-shadow .1s ease !important;
		border-color: #fff !important;
		&:active {
			border-color: #f5f5f5 !important;
			box-shadow: 0px -6px 10px rgba(255, 255, 255, 1), 0px 4px 15px rgba(0, 0, 0, 0.1), 0px 3px 6px rgba(0, 0, 0, 0.1) inset !important;
		}
	}

::v-deep .u-button {
		margin: 0 auto;
		height: 56px !important;
		border-radius: 99px !important;
		border: 1px solid rgba(255, 255, 255, .4) !important;
		box-shadow: 0 2px 4px rgba(0, 0, 0, .2) !important;
		background-image: linear-gradient(#41a2ff, #0f7ff9) !important;
		transition: box-shadow .15s ease !important;
		font-size: 30rpx !important;
	}

	::v-deep .loginBtn .u-button:active {
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0) !important;
		background-image: linear-gradient(#0f7ff9, #41a2ff) !important;
	}
.backBtn{
	font-size: 30rpx;
	text-align: center;
	width: 100%;
	margin: 30rpx 0;
}

</style>
