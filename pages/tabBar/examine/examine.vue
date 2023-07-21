<template>
	<view class="box">
		<!-- 自定义导航栏 -->
		<view class="navBarBox fix">
			<!-- 状态栏占位 -->
			<view class="statusBar" :style="{ paddingTop: statusBarHeight + 'px' }"></view>
			<!-- 真正的导航栏内容 -->
			<view style="display: flex; flex-direction: column;" >
				<view class="navBar">
					<u-icon style=" margin-left: -25px;" name="arrow-left" color="black" size="17" @click="goBack" />
					<view class="barText">工作通知审核</view>
				</view>
			</view>
		</view>
		<!-- 页面内容 -->
		<view class="contentList">
			<view class="buttonGroup">
				<view style="display: flex;">
					<view  class="buttonAll all"
						:class="{ 'active': selectedSaleAnalysis === 'all'}" 
						@click="handleButtonClick({label: 'all',name: '全部'})">
						全部
					</view>
					<view v-for="(button, index) in buttons" :key="index" class="buttonItem"
						:class="{ 'active': selectedSaleAnalysis === button.label,
						 'all': button.label === 'all',
						 'red': button.label === 'red',
						 'orange':button.label === 'orange',
						 'yellow':button.label === 'yellow',
						 'blue': button.label === 'blue'}" 
						@click="handleButtonClick(button)">
						{{ button.name }}
					</view>
				</view>
				<view class="switchBtn">
					<text style="margin-right: 7px;">仅紧临</text>
					<u-switch v-model="checked"  size="20" @change="clickSwitch"></u-switch>
				</view>
			</view>
			<view class="examineList">
				<view class="listHead">
					<u-checkbox-group style="margin-left: 15px;">
						<u-checkbox v-model="isReadOnly" :checked="isReadOnly" @change="chooseRead"></u-checkbox>只显示待审核
					</u-checkbox-group>
				</view>
				<view class="listContent" v-if="examineList.length > 0">
					<view v-for="(item, index) in examineList" :key="index" class="itemContent">
						<view class="content" @click="toDetail(item)">
							<text>[{{item.colorContent}}]</text>
							<text>{{item.title}},{{item.content}}</text>
							<view  style="float: right; width: 80px;margin-top: -5px;">
								<u-button v-if="item.buttonContent == '已审核通过'" size="mini" class="buttonCo" style="background-color:rgb(17, 204, 33);color: white">
									{{item.buttonContent}}
								</u-button>
								<u-button v-else-if="item.buttonContent == '已驳回'" size="mini" class="buttonCo" style="background-color:rgb(153, 148, 143);color: white">
									{{item.buttonContent}}
								</u-button>
								<u-button v-else type="error" size="mini" class="buttonCo">
									{{item.buttonContent}}
								</u-button>
							</view>
						</view>
						
					</view>
				</view>
				<view v-else>
					<u-empty
						mode="data"
						icon="http://cdn.uviewui.com/uview/empty/data.png"
						margin-top="50%">
					</u-empty>
				</view>
			</view>
		</view>
		<!-- <tabBar :currentPagePath="page"></tabBar> -->
	</view>
</template>

<script>
	import tabBar from '../tabBarIndex.vue'
	import {getExamine} from '../../../api/examine.js'
	export default {
		components:{
			// tabBar
		},
		data() {
			return {
				data: {
					pageIndex: 1,
					pageSize: 10,
					searchParams: {
						emergType: null,//1-紧急；2-常规
						warningLevel: null,//1-红色预警；2-橙色预警；3-黄色预警；4-蓝色预警
						reviewStatus: null//1：未审核，2：已审核，3：审核已驳回	
					}
				},
				page: 'pages/tabBar/examine/examine',
				checked: false,
				isReadOnly: false,
				statusBarHeight: 0,
				buttons: [
					{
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
				examineList: [],
			}
		},
		onLoad() {
			//获取手机状态栏高度
			this.statusBarHeight = uni.getSystemInfoSync()['statusBarHeight'];
			uni.hideTabBar();
		},
		onShow() {
			this.getExanineList();
		},
		methods: {
			goBack() {
				console.log("1111")
				uni.switchTab({
				    url:'/pages/tabBar/firstPage/firstPage'
				});
			},
			getExanineList() {
				this.data.searchParams.reviewStatus = this.isReadOnly ? 1 : null;
				this.data.searchParams.emergType = this.checked ? 1 : null;
				this.data.searchParams.warningLevel = this.selectedSaleAnalysis == 'all' ? null : this.selectedSaleAnalysis =='red' ? 1 : this.selectedSaleAnalysis =='orange' ? 2: this.selectedSaleAnalysis =='yellow'? 3 : 4;
				getExamine(this.data).then(res => {
					if(res.code == 100) {
						this.examineList = res.data ? res.data : [];
						console.log("res111111",res);
						this.examineCopy = this.examineList;
						if(this.examineList.length > 0) {
							
							this.examineList.forEach((item, index) => {
								this.examineList[index].colorContent = item.warningLevel == 1 ? '红色预警': item.warningLevel == 2 ? '橙色预警': item.warningLevel == 3 ? '黄色预警':'蓝色预警'; 
								this.examineList[index].buttonContent = item.reviewStatus == 1 ? '待审核': item.reviewStatus == 2 ? '已审核通过' : '已驳回';
								this.examineList[index].role = 'leader';
								this.examineList[index].warningLevel = item.warningLevel;
							});
						}
					}
				})
			},
			handleButtonClick(button) {
				this.selectedSaleAnalysis = button.label;
				this.getExanineList();
			},
			chooseRead(e) {
				this.isReadOnly = e;
				this.getExanineList();
			},
			toDetail(item) {
				console.log("item",item)
				uni.navigateTo({
				  url: `/pages/tabBar/notice/detail?data=` + encodeURIComponent(JSON.stringify(item))
				})
			},
			//下拉刷新
			onPullDownRefresh() {
				console.log('refresh');
				setTimeout(() => {
					uni.stopPullDownRefresh();
					this.getExanineList();
				}, 1000);
			},
			clickSwitch(e) {
				this.getExanineList();
			}
		}
	}

</script>

<style>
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
		background-color:lightgrey;
		height: 45px;
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
}
.barText{
	text-align: center;
	width: 85%;
	font-size: 16px;
	/* text-align: center; */
	font-weight: 600;
}
.statusBar{
	background-color:lightgrey;
}
.contentList{
	display: flex;
	flex-direction: column;
}
.buttonGroup{
	margin: 18px 12px;
	display: flex;
	align-items: center;
	justify-content: space-between;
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
.buttonItem{
	margin-left:5px;
	color: white;
	display: flex;
	flex-direction: row;
	justify-content: center;
	align-items: center;
	width: 47px;
	height: 30px;
	border-radius: 5px;
}
.active {
	border: 1.5px solid #8d8d8d;
}
.all {
	background-color: rgb(17,204,33);
}
.red {
	background-color: red;
}
.orange {
	background-color: rgb(251, 158, 13);
}
.yellow {
	background-color: rgb(255, 223, 37);
}
.blue {
	background-color: rgb(2, 167, 240);
}
.switchBtn{
	display: flex;
	align-items: center;
}
.listHead{
	display: flex;
	align-items: center;
	background-color:lightgrey;
	height: 35px;
}
.listContent{
	display: flex;
	flex-direction: column;
	padding: 10px 10px;
}
.itemContent{
	font-size: 16px;
	color: gray;
	margin-top: 10px;
	border-bottom: 1px solid lightgrey;
	
}
.content{
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;
}
.buttonCo{
	margin-top: 5px;
	margin-bottom: 10px;
}
</style>