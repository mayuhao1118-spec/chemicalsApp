<template>
	<view class="box" >
		<!-- 自定义导航栏 -->
		<view class="navBarBox fix">
			<!-- 状态栏占位 -->
			<view class="statusBar" :style="{ paddingTop: statusBarHeight + 'px' }"></view>
			<!-- 真正的导航栏内容 -->
			<view class="navBar" >
				<view class="barText">{{user.name}}收到的工作通知</view>
				<view >
					<u-button type="text" @click="loginOut" style="color: #1890ff;margin-right: 5px;width: 65px;">退出</u-button>
				</view>
				<!-- <view class="barText">{{registerID}}</view> -->
				<!-- <view style="flex: 1;" @click="loginOut">退出</view> -->
			</view>
		</view>
    <div v-if="loading" style='display: flex;justify-content: center;position: absolute;width:100%;top: 40%;left: 0'>
      <u-loading-icon></u-loading-icon>
    </div>
		<!-- 页面内容 -->
    <view class="controlBar">
      <view class="buttonGroup">
        <view  class="buttonItem all"
               :class="{ 'active': selectedSaleAnalysis === 'all'}"
               @click="handleButtonClick({label: 'all',name: '全部'})">
          全部
        </view>
        <view v-for="(button, index) in buttons" :key="index" class="buttonItem"
              :class="{ 'active': selectedSaleAnalysis === button.label,
						 'red': button.label === 'red',
						 'orange':button.label === 'orange',
						 'yellow':button.label === 'yellow',
						 'blue': button.label === 'blue'}"
              @click="handleButtonClick(button)">
          {{ button.name }}
        </view>
      </view>
      <view class="listHead">
<!--        <view class="switchBtn">
          <u-checkbox-group>
            <u-checkbox v-model="isReadOnly" @change="chooseRead"></u-checkbox>
          </u-checkbox-group>
          <text>只显示未读</text>
        </view> -->
        <view class="switchBtn">
          <u-switch v-model="checked" size="20" @change="clickSwitch" style="margin-right: 6px"></u-switch>
          <text>仅紧临</text>
        </view>
      </view>
    </view>
		<view style="display: flex;flex-direction: column;margin-bottom: 55px;">
			<view class="noticeList">
<!--				<view class="listContent" v-if="noticeList.length > 0" >-->
        <scroll-view :scroll-top="scrollTop" scroll-y="true" class="listContent" @scrolltoupper="upper" v-if="noticeList.length > 0"
                     @scrolltolower="lower" @scroll="scroll" lower-threshold="50">
					<view v-for="(item, index) in noticeList" :key="index" class="itemContent" @click="toDetail(item)">
						<view class="content" v-if="item.isResponse" >
								<text style="color:rgb(17, 204, 33);" >[已叫应]</text>
								<text>[{{item.colorContent}}]</text>
								<text>{{item.title}}</text>
              <view>
                {{item.content}}
              </view>
								<!-- <view v-if="item.isResponse" style="float: right; width: 80px;margin-top: 3px;"> -->
									<!-- <u-button @click="toDetail(item)"v-if="item.buttonContent == '已叫应'" size="mini" style="margin-bottom: 10px;background-color:rgb(17, 204, 33);color: white;">
										{{item.buttonContent}}
									</u-button>
									<u-button v-else-if="item.buttonContent == '待叫应'" type="error" size="mini" style="margin-bottom: 10px;" @click="openDialog(item)">
										{{item.buttonContent}}
									</u-button>
									<u-button @click="toDetail(item)" v-else type="error" size="mini" style="margin-bottom: 10px;">
										{{item.buttonContent}}
									</u-button> -->
								<!-- </view> -->
						</view>
						<view class="contentNoRead" v-else>
								<u-badge :is-dot="true" type="error" style="position: absolute;"></u-badge>
								<text style="color: red;margin-left:10px;" @click="toDetail(item)">[未叫应]</text>
								<text @click="toDetail(item)">[{{item.colorContent}}]</text>
								<text @click="toDetail(item)">{{item.title}},{{item.content}}</text>
								<!-- <view style="float: right; width: 80px;margin-top: 3px;"> -->
									<!-- <u-button @click="toDetail(item)" v-if="item.buttonContent == '已叫应'" size="mini" style="margin-bottom: 10px;background-color:rgb(17, 204, 33);color: white;">
										{{item.buttonContent}}
									</u-button>
									<u-button  v-else-if="item.buttonContent == '未叫应'" type="error" size="mini" style="margin-bottom: 10px;" @click="openDialog(item)">
										{{item.buttonContent}}
									</u-button>
									<u-button @click="toDetail(item)" v-else type="error" size="mini" style="margin-bottom: 10px;">
										{{item.buttonContent}}
									</u-button> -->
								<!-- </view> -->
						</view>
					</view>
        </scroll-view>
<!--				</view>-->
				<view v-else>
					<u-empty margin-top="40%" text="数据为空" mode="data"></u-empty>
				</view>
			</view>
		</view>
		<view class="lastbottom">共<span style="font-weight: 600;"> {{noticeList.length}} </span>条 未叫应<span style="font-weight: 600;">{{noSpeak}}</span> 条</view>
		<dia ref="showDialog" @close="close"></dia>
		<tabBar :currentPagePath="page" :tabBarList="tabBarLists"></tabBar>
	</view>
</template>

<script>
	import { getNotice, update,confirm } from '../../../api/notice';
	import dia from './dialog.vue';
	import tabBar from '../tabBarIndex.vue'
	export default {
		components:{
			dia,
			tabBar
		},
		data() {
			return {
				noSpeak: 0,
				tabBarLists: [],
				// 状态栏高度
				statusBarHeight: 0,
				checked: false,
				isReadOnly: false,
				showDialog: false,
				data: {
					pageIndex: 1,
					pageSize: 10,
					searchParams: {
						emergType: null,//1-紧急；2-常规
						warningLevel: null,//1-红色预警；2-橙色预警；3-黄色预警；4-蓝色预警
						readStatus: null//0-未读，1-已读
					}
				},
        total: 0,
        scrollTop: 0,
        loading: false,
				buttons: [{
					label: 'red',
					name: '红'
				},
				{
					label: 'orange',
					name: '橙'
				},
				{
					label: 'yellow',
					name: '黄'
				},
				{
					label: 'blue',
					name: '蓝'
				},
				],
				selectedSaleAnalysis: 'all',
				noticeListCopy: [],
				noticeListCopyRead:[],
				noticeList: [],
				user: {
					name: ''
				},
				page: 'pages/tabBar/notice/notice',
				registerID: '',
			}
		},
		onShow () {
      this.data.pageIndex = 1
			this.tabBarLists = uni.getStorageSync('tabBarList');
			this.user.name = uni.getStorageSync('user').realName;
			this.getNoticeList();
			// this.registerID = uni.getStorageSync('registrationID');
			// this.page = this.$route.meta.pagePath;
		},
		onLoad() {
			//获取手机状态栏高度
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			uni.hideTabBar();
			// uni.startPullDownRefresh();
		},
		methods: {
			loginOut() {
				uni.clearStorageSync();
				uni.clearStorage();
				uni.navigateTo({
					url: '/pages/index/index'
				})
			},
			getNoticeList() {
				this.loading = true
				this.noSpeak = 0;
				// this.data.searchParams.readStatus = this.isReadOnly ? 0 : null;
				this.data.searchParams.readStatus = null;
				this.data.searchParams.emergType = this.checked ? 1 : null ;
				this.data.searchParams.warningLevel =  this.selectedSaleAnalysis =='all' ? null : this.selectedSaleAnalysis =='red' ? 1 : this.selectedSaleAnalysis =='orange' ? 2: this.selectedSaleAnalysis =='yellow'? 3 : 4;
				getNotice(this.data).then(res => {
					if (res.code == 100) {
						// this.noticeList = res.data ? res.data : [];
						let list = res.data?res.data: [];
						if (res.pageIndex != 1) {
						  this.noticeList = this.noticeList.concat(list)
						} else {
						  this.noticeList = list;
						}
						this.total = res.total
						this.noticeListCopy = this.noticeList;
						if (this.noticeList.length > 0) {
							this.noticeList.forEach((item, index) => {
								if(item.responseStatus == 1){
									this.noSpeak++;
								}
								this.noticeList[index].isResponse = item.responseStatus == 2 ? true : false;
								this.noticeList[index].colorContent = item.warningLevel == 1 ? '红色预警': item.warningLevel == 2 ? '橙色预警': item.warningLevel == 3 ? '黄色预警':'蓝色预警'; 
								this.noticeList[index].buttonContent = item.responseStatus == 1 ? '待叫应': item.responseStatus == 2 ? '已叫应' : '超时未叫应';
							});
						}
					}else{
            uni.$u.toast(res.msg)
          }
          this.loading = false
				}).catch(err=>{
				})
			},
			handleButtonClick(button) {
        this.data.pageIndex = 1
				this.selectedSaleAnalysis = button.label; 
				this.getNoticeList();
			},
			chooseRead(e) {
				this.isReadOnly = e;
				this.getNoticeList();
				// if(e) {
				// 	this.noticeList = this.noticeList.filter(item => item.isRead == false);
				// }else {
				// 	this.getNoticeList();
				// }
			},
			toDetail(item) {
				console.log("item",item)
				//改为修改叫应状态
				if (item.responseStatus === 1) {
					this.updateResponseStatus(item);
				}
				uni.setStorageSync('fdetailData', item);
				uni.setStorageSync('backFlag','notice');
				uni.navigateTo({
				  url: `/pages/tabBar/notice/detail?data=` + encodeURIComponent(JSON.stringify(item))
				})
			},
			updateResponseStatus(item) {
				confirm({id: item.id}).then(res => {});
			},
			openDialog(item){
				this.$refs.showDialog.id = item.id;
				this.$refs.showDialog.open();
				console.log("点击",this.showDialog)
			},
			close(){
				console.log("触发close")
				this.getNoticeList();
			},
			// loginOut() {
			// 	uni.removeStorageSync('tk');
			// 	uni.removeStorageSync('uid');
			// 	uni.removeStorageSync('user');
			// 	uni.navigateTo({
			// 	  url: `/pages/index/index`
			// 	})
			// },
			//下拉刷新
			onPullDownRefresh() {
				console.log('refresh');
				setTimeout(() => {
					uni.stopPullDownRefresh();
					this.getNoticeList();
				}, 2000);
			},

      upper: function(e) {
        // console.log(e)
      },
      lower: function(e) {
        if (this.data.pageIndex * this.data.pageSize >= this.total){
          // uni.$u.toast('已加载全部数据')
          return
        }
        //并且让页码+1,调用获取数据的方法获取第二页数据
        this.data.pageIndex++
        //此处调用自己获取数据列表的方法
        this.getNoticeList()
      },
      scroll: function(e) {
        // console.log(e)
      },

			clickSwitch(e) {
        this.data.pageIndex = 1
				this.getNoticeList();
			},
		}
	}
</script>

<style lang="scss" scoped>
.box {
	display: flex; 
	flex-direction: column; 
	width: 100%; 
	height: 100%;
}
.fix{
	position: sticky;
	top: 0;
	left: 0;
	right: 0;
	width: 100%;
	z-index: 1;
}
.navBarBox .navBar {
  background-color:#fff;
  height: 50px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  box-shadow: 0 3px 12px rgba(0,0,0,0.05);
}
.barText{
	 margin-left: 35px; 
	text-align: center;
	width: 85%;
	font-size: 16px;
	/* text-align: center; */
	font-weight: 600;
}
.statusBar{
	background-color:lightgrey;
}
/* .navBarBox .navBar .logo {
	width: 82rpx;
	height: 82rpx;
	margin-right: 10rpx;
} */

.controlBar{
  margin: 12px 12px 0;
  padding: 12px;
  height: 90px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: calc(100% - 24px);
  background: #fff;
  border-radius: 5px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.05);

  .buttonGroup{
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .listHead{
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}

.buttonItem{
  width: calc(20% - 4px);
	color: white;
	display: flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	height: 30px;
	border-radius: 5px;
  &.active{
    border: 1px solid rgba(0,0,0,.4);
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }
}
.buttonAll{
	margin-left:5px;
	color: white;
	display: flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	width: 35px;
	height: 30px;
	border-radius: 5px;
	font-size: 12px;
	font-weight: 700;
}
.all {
	background-color: rgb(17,204,33);
  &.active{
    background-image: linear-gradient(#22992d,#12da23);
  }
}
.active {
	border: 1.5px solid #8d8d8d;
}
.red {
	background-color: #ff5555;
  &.active{
    background:linear-gradient(#dc2f2f, #ff5b5b);
  }
}
.orange {
	background-color: rgb(251, 158, 13);
  &.active{
    background: linear-gradient(#e28e0c,#ffa90e);
  }
}
.yellow {
	background-color: rgb(255, 223, 37);
  &.active{
    background: linear-gradient(#e6c921,#ffef28);
  }
}
.blue {
	background-color: #409EFF;
  &.active{
    background: linear-gradient(#3a8ee6,#44a9ff);
  }
}
.switchBtn{
	display: flex;
	align-items: center;
}

.noticeList{
  margin-top: 12px;
  height: calc(100vh - 286px);
  overflow: hidden;
  overflow-y: scroll;
}

.listContent{
	display: flex;
	flex-direction: column;
  width: calc(100% - 24px);
	margin: 0 12px;
  background: #fff;
  border-radius: 5px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.05);
  height: 100%;
  // margin-bottom: 30px;
}
.itemContent{
	font-size: 16px;
	color: #333;
	margin-top: 15px;
  padding: 0 12px 15px;
	border-bottom: 1px solid #ebebeb;

  //&:last-of-type{
  //  border-bottom: none;
  //}
}
.content{
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;

  view{
    font-size: 14px;
    color: #666;
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
  }
}
.contentNoRead{
	font-size: 14px;
	margin-bottom: 10px;
}
.lastbottom{
	width: 100%;
	height: 40px;
	background-color: white;
	text-align: center;
	line-height: 40px;
	position: fixed;
	bottom: 50px;
	z-index: 99;
	font-size: 16px;
  box-shadow: 0 -3px 12px rgba(0,0,0,0.04);
  border-radius: 5px 5px 0 0;
  span{
    margin: 0 2px;
  }
}
</style>
