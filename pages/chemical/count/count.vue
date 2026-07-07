<template>
	<view class="box">
    <view class="m-p-15">
      <view class="userInfo">
        <view class="info-l">
          <image :src="avator" mode="aspectFill"></image>
        </view>

        <view class="info-r">
          <view class="info-n">
<!--            用户：-->
            <span>{{username}}</span>

          </view>
          <view class="info-id" @click="resetPwd()">
            <u-icon name="edit-pen" color="#e6e6e6" size="16"></u-icon><span>修改密码</span>
          </view>
        </view>
      </view>
      <view class="card-list">
        <view class="paper-card">
          <view :class="user.useProd == 1?'menu-i':'menu-i-l'" @click="toHazmat">
            <view class="menu-l">
              <u-icon name="warning" color="#0f7ff9" size="32"></u-icon>
              <view><span style="color: #ed6464">危化品</span>操作记录</view>
            </view>
            <u-icon name="arrow-right" color="#ccc" size="20"></u-icon>
          </view>
          <view class="menu-i" @click="toProduct" v-if="user.useProd == 1">
            <view class="menu-l">
              <u-icon name="bag" color="#0f7ff9" size="32"></u-icon>
              <view><span style="color: #5fb734">成品</span>操作记录</view>
            </view>
            <u-icon name="arrow-right" color="#ccc" size="20"></u-icon>
          </view>
        </view>
<!--          <u-empty v-else text="暂无已完成的考试记录" mode="list"></u-empty>-->
      </view>
	  <view class="loginBtn">
	  	<u-button @click="loginOut" type="primary" text="退出登录" shape="circle"></u-button>
	  </view>
	  <image src="../../../static/my-bg.png" mode="widthFix" class="back-ground"></image>
	  </view>
	  <u-modal :show="showModal" title="修改密码" :showConfirmButton="false" :closeOnClickOverlay="true" ref="uModal" :asyncClose="true" @close="closeModal()">
	    <view>
	      <u-form labelPosition="top" labelWidth="120" :model="pwdForm" :rules="rules" ref="uForm">
	        <u-form-item
	            prop="password"
	            ref="password"
	            label="新密码"
	        >
	          <u-input v-model="pwdForm.password" placeholder="请输入新密码" :password="isPwd1">
	            <template slot="suffix">
	              <u-icon :name="isPwd1?'eye':'eye-off'" color="#999" size="20" @click="isPwd1 = !isPwd1"></u-icon>
	            </template>
	          </u-input>
	        </u-form-item>
	        <u-form-item
	            prop="rePassword"
	            ref="rePassword"
	            label="确认密码"
	        >
	          <u-input v-model="pwdForm.rePassword" placeholder="请输入新密码" :password="isPwd2">
	            <template slot="suffix">
	              <u-icon :name="isPwd2?'eye':'eye-off'" color="#999" size="20" @click="isPwd2 = !isPwd2"></u-icon>
	            </template>
	          </u-input>
	        </u-form-item>
	      </u-form>
	      <u-button type="primary" style="margin-top: 20px" text="确认" @click="confirmPwd()"></u-button>
	    </view>
	  </u-modal>
	  <u-toast ref="uToast"></u-toast>
	  <tabBar :currentPagePath="page"></tabBar>
    </view>
</template>

<script>
	import tabBar from '../../tabBarIndex.vue'
  import {loginOut, postHazmatReturn, resetPwd} from "../../../api/chemical/index.js";
  import avatorPic from '../../../static/avator.png'
	export default {
		components:{
			tabBar
		},
		data() {
			return {
				page: 'pages/chemical/count/count',
        username: '',
        examParams: {
          pageNum: 1,
          pageSize: 10,
          completed: 1
        },
        examList: [],
        totalPage: 0,
        user: {},
        avator: avatorPic,
        showModal: false,
        pwdForm:{
          id: null,
          password: '',
          rePassword: ''
        },
        rules: {
          password: [
            {
              type: 'string',
              required: true,
              message: '新密码不可为空',
              trigger: ['blur', 'change']
            },
            {
              validator: (rule, value, callback) => {
                return /^(?![a-zA-Z]+$)(?!\d+$)(?![!@#$%^&\.*]+$)(?![a-zA-Z\d]+$)(?![a-zA-Z!@#$%^&\.*]+$)(?![\d!@#$%^&\.*]+$)[a-zA-Z\d!@#$%^&\.*\-_]{6,16}$/.test(value)
              },
              message: '密码须同时包含字母、数字和特殊字符，长度在6-16之间',
              trigger: ['change','blur'],
            }
          ],
          rePassword: [
            {
              type: 'string',
              required: true,
              message: '请再次确认密码',
              trigger: ['blur', 'change'],
            },
            {
              validator: (rule, value, callback) => {
                return value == this.pwdForm.password;
              },
              message: '两次输入密码不一致',
              trigger: ['change','blur'],
            }
          ]
        },
        isPwd1: true,
        isPwd2: true
			}
			
		},
    created(){
		uni.hideTabBar()
    },
		onLoad() {
      this.username = uni.getStorageSync('name')
      this.user = uni.getStorageSync('userSet')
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

      toHazmat(){
        uni.setStorageSync("prevPage", '/pages/chemical/count/count');
        uni.navigateTo({
          url: '/pages/chemical/count/countDetail'
        })
      },

      toProduct(){
        uni.setStorageSync("prevPage", '/pages/chemical/count/count');
        uni.navigateTo({
          url: '/pages/chemical/count/productDetail'
        })
      },

      loginOut(){
        uni.showModal({
          title: '提示',
          content: '是否确认退出该账号？',
          success: async function (res) {
            if (res.confirm) {
              loginOut().then(res=>{
                if(res.code == 200){
                  uni.showToast({
                    title: '账户已退出',
                    duration: 800
                  })
                  setTimeout(()=>{
                    if (!uni.getStorageSync('isSave') || uni.getStorageSync('isSave') == false) {
                    	uni.clearStorageSync()
                    }
                    uni.navigateTo({
                      url: '/pages/chemical/index'
                    })
                  },800)
                }
              })
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        })
      },

      resetPwd(){
        const t = this
        t.showModal = true
      },

      confirmPwd(){
        const t = this
        t.$refs.uForm.validate().then(res => {
          let data = {}
          data.id = uni.getStorageSync("uid");
          data.password = t.base64Encode(t.pwdForm.password)
          resetPwd(data).then((r)=>{
            if(r.code == 200){
              t.$refs.uToast.show({
                type: 'default',
                message: '密码已修改，请重新登录',
                duration: 1000
              })
              loginOut().then(res=>{
                if(res.code == 200){
                  setTimeout(()=>{
                    uni.clearStorageSync();
                    uni.clearStorage();
                    uni.navigateTo({
                      url: '/pages/chemical/index'
                    })
                  },1000)
                }
              })
            }else{
              t.$refs.uToast.show({
                type: 'default',
                message: r.message
              })
            }
          }).catch((err) => {
            uni.showToast({
              title: err,
              duration: 2000
            })
          })
          t.closeModal()
        }).catch(errors => {
          uni.$u.toast('请按要求完善信息')
        })
      },

      closeModal(){
        this.showModal = false
        this.pwdForm = {
          id: null,
          password: '',
          rePassword: ''
        }
        this.isPwd1 = true
        this.isPwd2 = true
      }
		}
	}

</script>

<style lang='scss' scoped>
.box {
	display: flex; 
	flex-direction: column; 
	width: 100%; 
	height: 100%;
	
	.back-ground {
		width: 100%;
		position: absolute;
		left: 0;
		top: 0;
		z-index: -1
	}
}
.u-icon{
  margin: 0 !important;
}
.fix{
	position: sticky;
	top: 0;
	left: 0;
	right: 0;
	width: 100%;
	z-index: 1;
}


::v-deep .u-modal__title{
  padding-top: 20px !important;
}

::v-deep .u-modal__content{
  display: flex;
  flex-direction: column !important;
  align-items: center;
  text-align: left;
  padding-top: 0 !important;

  &>view{
    width: 100%;
  }
}

.m-p-15{
  width: 100%;
  padding-top: 50rpx;

  .userInfo{
    display: flex;
    align-items: center;
    width: calc(100% - 60px);
    margin: 40rpx auto;

    .info-l{
      width: 150rpx;
      height: 150rpx;
      border-radius: 75rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      margin-right: 20px;
      border: 2px solid #fff;
      box-sizing: border-box;
      image{
        width: calc(100% + 4px) !important;
        height: calc(100% + 4px) !important;
      }
    }

    .info-r{
      color: #fff;
      .info-n{
        display: flex;
        align-items: center;
        font-size: 36rpx;
        font-weight: bold;
        margin-bottom: 10px;

        span{
          margin-right: 10px;
        }
      }

      .info-id{
        display: flex;
        align-items: center;

        span{
          font-size: 24rpx;
          color: #e6e6e6;
        }
      }
    }
  }

  .card-list{
    width: 100%;
    margin: 60rpx 0;

    .paper-card{
      width: calc(100% - 40px);
      margin: 0 auto 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .menu-i,.menu-i-l{
        width: calc(50% - 5px);
        background: rgba(255,255,255,1);
        border-radius: 12px;
        display: flex;
        align-items: center;
        box-shadow: 0 3px 8px rgba(150,150,150,.1);
        justify-content: space-between;
        padding: 50rpx 30rpx;
        box-sizing: border-box;
        cursor: pointer;

        .menu-l{
          display: flex;
          align-items: center;
          font-size: 22rpx;
          color: #999;
          view{
            margin-left: 6px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            span{
              font-size: 32rpx;
              font-weight: bold;
              color: #333;
            }
          }
        }
      }
      .menu-i-l{
        width: 100%;
      }
    }
  }
}
.loginBtn {
		width: 100%;
		position: fixed;
		bottom: 100px;
		display: flex;
		justify-content: center;

		::v-deep .u-button {
			width: 40%;
			margin: 0;
			height: 80rpx;
		}
	}
</style>