<template>
	<view class="box">
		<image :src="loginTop" class="topImg" mode="widthFix"></image>
		<view class="main">
			<view class="header">
				<view class="titleFirst">
					你好~<br />欢迎来到安全教育考试</view>
			</view>
			<!-- <view class="form-area"> -->
			<u--form :model="form" ref="uForm" class="form">
				<u-form-item>
					<u-input v-model="form.username" :customStyle="userFocused? inputStyle:outputStyle" placeholder="请输入用户名"
						@focus="focusUser()" />
				</u-form-item>
				
				<u-form-item>
					<u-input v-model="form.password" :customStyle="codeFocused? inputStyle:outputStyle"
						:password="codeType === 'password'" placeholder="请输入密码" @focus="focusCode()">
						<template slot="suffix">
							<u-icon :name="codeType == 'password'?'eye-fill':'eye-off'" color="#999" size="20"
								@tap.stop="viewCode()"></u-icon>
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
</template>

<script>
	import {
		login,
		getLastApp
	} from '../../api/educate/index.js';
	import store from '@/store/index.js'
	import loginTop from '../../static/loginTop1.png'
	export default {
		data() {
			return {
				loginTop: loginTop,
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
				codeType: 'password',
				type: '',
				registrationID: '未获得',
				isLogining: false,
				saveAccount: false
			}
		},
		onShow() {
			wx.hideHomeButton()
			if (uni.getStorageSync('name_edu') && uni.getStorageSync('pwd_edu')) {
				console.log(uni.getStorageSync('name_edu'))
			} else {
				uni.clearStorageSync();
				uni.clearStorage();
			}
			if (uni.getStorageSync('isSaveEdu')) {
				this.saveAccount = true
				this.form.username = uni.getStorageSync('name_edu') || ''
				this.form.password = uni.getStorageSync('pwd_edu') || ''
			}
		},
		onLoad() {
			wx.showShareMenu({
				withShareTicket: true,
				menus: ['shareAppMessage', 'shareTimeline']
			})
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
				uni.setStorageSync('isSaveEdu', this.saveAccount)
			},
			back(){
				uni.redirectTo({
				  url: '/pages/index/index'
				})
			},
			Login() {
				const t = this
				if (t.form.username == '') {
					uni.showToast({
						title: '请输入用户名',
						duration: 1000
					})
					return
				}
				if (t.form.password == '') {
					uni.showToast({
						title: '请输入密码',
						duration: 1000
					})
					return
				}
				t.isLogining = true;
				// this.form.password = this.base64Encode(this.form.password)
				const {
					username,
					password,
					code,
					uuid
				} = t.form
				const data = {
					username,
					password,
					code,
					uuid
				}
				data.password = t.base64Encode(data.password)
				uni.removeStorageSync('tk_edu');
				login(data).then(res => {
					if (res.code === 200) {
						t.isLogining = false;
						uni.setStorageSync("name_edu", t.form.username);
						uni.setStorageSync("pwd_edu", t.form.password);
						uni.setStorageSync("tk_edu", res.data.token);
						uni.setStorageSync("uid_edu", res.data.id);
						uni.setStorageSync("userId_edu", res.data.userId);
						uni.setStorageSync('user_edu', res.data);
						this.$store.commit('setRoleId', 'user_educate');
						uni.switchTab({
							url: '/pages/educate/firstPage/firstPage'
						})
					} else {
						uni.showToast({
							icon: "none",
							title: res.message
						});
						t.form.password = '';
						t.isLogining = false;
					}
				}).catch(err => {
					t.form.password = '';
					t.isLogining = false;
				})
			},

			focusUser() {
				this.userFocused = true
				this.codeFocused = false
			},
			focusCode() {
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
	.box {
		width: 100%;
		height: 100vh;
		background: #f5f5f5;
		display: flex;
		flex-direction: column;
	}

	.topImg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 3px 5px rgba(21, 148, 232, .1))
	}

	.main {
		width: 100%;
		margin-top: 24rpx;
		padding: 0 40rpx;
		box-sizing: border-box;
	}

	.header {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.titleFirst {
		width: 90%;
		font-size: 44rpx;
		line-height: 1.5;
		font-weight: bold;
		letter-spacing: 2px;
		color: #333;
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

	.loginPsw {
		margin-bottom: 20px;
		display: flex;
		justify-content: space-between;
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

	::v-deep .u-button:active {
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