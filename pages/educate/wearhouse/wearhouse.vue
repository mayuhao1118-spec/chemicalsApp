<template>
	<view class="box">
		<!-- 页面内容 -->
    <view class="m-p-15">
      <view class="cardList" v-if="quizList && quizList.length>0">
        <scroll-view scroll-y="true" class="scroll-Y" @scrolltoupper="upper"
                     @scrolltolower="lower" lower-threshold="150" @scroll="scrollView" style="height:100%">
          <view style="padding: 20px 0 20px">
          <view class="card-i" v-for="(item,index) in quizList" :key="index">
              <view class="card-i-l">
				  <view>
					  <view class="tit-name">{{item.name}}</view>
					    <span style="display:block;color: #999;font-size: 12px;margin-bottom: 10px;">已刷{{item.exerciseCount}}/{{item.totalCount}}</span>
				  </view>
              
                <span style="display:flex;align-items: center;color: #999;font-size: 12px;"><u-icon name="clock" color="#999" size="18" style="margin-bottom: 0;margin-right: 2px"></u-icon>{{item.createTime}}</span>
              </view>
              <view class="card-i-r">
			          <u-button v-if="item.exerciseCount == 0" class="study-button" type="success" text="开始刷题" shape="circle" size="small" @click="getQuestionIds(item,1)"></u-button>
                <u-button v-if="item.exerciseCount > 0" class="study-button" type="success" text="继续刷题" shape="circle" size="small" @click="getQuestionIds(item,2)"></u-button>
                <u-button class="study-button" type="error" text="查看错题" shape="circle" size="small" @click="getQuestionIds(item,3)"></u-button>
                <u-button class="study-button" text="重置" shape="circle" size="small" @click="reSet(item.id)"></u-button>
              </view>
          </view>
          </view>
        </scroll-view>
      </view>
      <u-empty v-else text="暂无记录" mode="data"></u-empty>
    </view>
	<tabBar :currentPagePath="page"></tabBar>
	</view>
</template>

<script>
	import tabBar from '../../tabBarIndex.vue'
  import {getQuizHouse,getCleanRecord} from '../../../api/educate/wearhouse.js'
	export default {
		components:{
			tabBar
		},
		data() {
			return {
				page: 'pages/educate/wearhouse/wearhouse',
        classParams: {
          pageNum: 1,
          pageSize: 10,
        },
        quizList: [],
        totalPage: 0,
			}
		},
		onLoad() {
      this.classParams.pageNum = 1
      this.getQuizList()
		},
		onShow() {
			// this.role = uni.getStorageSync('roleName');
		},
    created(){
      uni.hideTabBar()
    },
    mounted(){

    },
		methods: {

      getQuizList(){
        const t = this
        getQuizHouse(t.classParams).then(res => {
          if(res.code == 200) {
            let list = res.data.list?res.data.list: [];
            if (res.data.pageNum != 1) {
              t.quizList = t.quizList.concat(list)
            } else {
              t.quizList = list
            }
            t.totalPage = res.data.totalPage
          }else{
            uni.$u.toast(res.message)
          }
        })
      },

      async getQuestionIds(item,type){
        if(item.totalCount == 0){
          uni.showToast({
            title: '该题库暂无题目',
            duration: 1000
          });
          return
        }
        // if(type == 2 && item.totalCount == item.exerciseCount){
        //   uni.showToast({
        //     title: '该题库所有题目已刷完',
        //     duration: 1000
        //   });
        //   return
        // }
        uni.setStorageSync("prevPage_edu", '/pages/educate/wearhouse/wearhouse');
        uni.navigateTo({
          url: `/pages/educate/wearhouse/questions?bank=` + encodeURIComponent(JSON.stringify(item)) + `&type=` + encodeURIComponent(JSON.stringify(type))
        })
      },

      reSet(id){
        const t = this
        uni.showModal({
          title: '提示',
          content: '是否重置所选题库的刷题记录？',
          success: async function (res) {
            if (res.confirm) {
              const res = await getCleanRecord({bankId: id})
              if(res.code == 200){
                uni.showToast({
                  title: '刷题记录已重置',
                  duration: 1000
                });
                // t.classParams.pageNum = 1
                // t.getQuizList()
                uni.reLaunch({
                  url: '/pages/educate/wearhouse/wearhouse'
                })
              }else{
                uni.showToast({
                  title: '记录重置失败，请稍后再试',
                  duration: 1000
                });
              }
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        })
      },
      upper(e) {
        // console.log(e)
      },
      lower(e) {
        //并且让页码+1,调用获取数据的方法获取第二页数据
        this.classParams.pageNum++
        //此处调用自己获取数据列表的方法
        if (this.classParams.pageNum > this.totalPage){
          uni.$u.toast('已加载全部数据')
          return
        }
        this.getQuizList()
      },
      scrollView(e) {
        // console.log(e)
      }
		}
	}

</script>

<style lang="scss" scoped>

.m-p-15{
  width: 100%;
  
  ::v-deep .u-empty{
  	  margin-top: 300rpx !important;
  }
}
.cardList{
  width: 100%;
  height: 100vh;
  box-sizing: border-box;

  .card-i{
    width: calc(100% - 30px);
    background: #fff;
    border-radius: 20rpx;
    padding: 15px;
    margin: 0 auto 15px;
    position: relative;
    display: flex;
    align-items: stretch;
    box-sizing: border-box;
    box-shadow: 4px 4px 12px rgba(150,150,150,.05);

    &:last-of-type{
      margin-bottom: 0;
    }
    
  .card-i-l{
    width: 75%;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	justify-content: space-between;
    .tit-name{
      width: 100%;
      font-size: 36rpx;;
	  margin-bottom: 12rpx;
      font-family: "PingFang SC";
      font-weight: 800;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
  }
  .card-i-r{
	width: 25%;
	display: flex;
	flex-direction: column;
    justify-content: space-between;
	::v-deep .u-button{
	  width: 100%;
	  margin-bottom: 10rpx !important;
	  
	  &:last-of-type{
		  margin-bottom: 0 !important;
	  }
	}
  }
  }
}

</style>