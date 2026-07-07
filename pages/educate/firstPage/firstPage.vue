<template>
	<!-- 自定义导航栏 -->
	<view>
		<view class="page-content">
			<view style="width: 100%;padding: 0 15px;box-sizing: border-box;margin: 20px 0">
				<u-swiper :list="swiperList" indicatorMode="dot" bgColor="#f5f7fa" circular height="160" indicator
					previousMargin="30" nextMargin="30"></u-swiper>
			</view>
			<scroll-view scroll-y="true" class="scroll-Y" @scrolltoupper="upper" @scrolltolower="lower"
				lower-threshold="150" @scroll="scrollView" style="height:calc(100vh - 244px)">
				<view class="m-p-15">
					<view class="card" style="width:100%">
						<view class="card-t">
							<span class="card-t-l">我的线上课程</span>
							<span class="card-t-r" @click="toCourses">查看全部</span>
						</view>
						<view class="card-c" v-if="Array.isArray(classList) && classList.length>0">
							<view class="card-i" v-for="(item,index) in classList" :key="index">
								<u-image radius="16px" width="200rpx" height="200rpx" :show-loading="true"
									:src="getImageUrl(item.course.logo)" mode="aspectFill">
								</u-image>
								<!--            <view class="card-i-t">目前已学：{{item.totalProgress}}分钟</view>-->
								<view class="card-i-r">
									<view class="card-i-r-t">
										<view>{{item.phaseName + '-' + item.course.name}}</view>
										<span style="display: flex;">
											<u-tag :text="item.course.stopTime ? '截止时间：' + item.course.stopTime : '截止时间：暂无'" type="warning" plain size="mini"></u-tag>
										</span>
										
									</view>
									<view class="card-i-r-b">
										<u-tag icon="clock" :text="secondsToHms(item.course.period)" type="success"
											size="mini" shape="circle" plain plainFill></u-tag>
										<u-button class="study-button" type="primary" text="开始学习" shape="circle"
											size="small" @click="toStudy(item)"></u-button>
									</view>
								</view>
							</view>
						</view>
						<view class="card-c" v-else>
							<span style="font-size: 28rpx;color: #999;">暂无课程信息</span>
						</view>
					</view>
				</view>
				<view class="m-p-15">
					<view class="card" style="width:100%">
						<view class="card-t">
							<span class="card-t-l">我的考试</span>
							<!--          <uni-data-select
              v-model="examParams.state"
              placeholder="完成状态"
              :localdata="examSelect"
              :clear="true"
              @change="changeExam"
          ></uni-data-select> -->
							<div>
								<!-- 			  <span @click="showSelect = true" class="uni-stat__select"><text>{{examSelect[0][examParams.state].text}}</text><u-icon name="arrow-down" color="#999" size="14"></u-icon></span>
			  <u-picker :show="showSelect" :columns="examSelect" @confirm="confirm" @cancel="showSelect = false" keyName="text"></u-picker> -->
								<u-tabs :list="examSelect" :current="currentTab" @click="changeState"></u-tabs>
							</div>


						</view>
						<view class="card-c card-d" v-if="examList && examList.length>0">
							<view class="paper-card" v-for="(item,index) in examList" :key="index"
								@click="toExam(item)">
								<u-tag :show="item.state == 2" class="paper-score" :text="item.score" :icon="item.passed == 1?'checkmark-circle':'checkmark-circle'" plain :type="item.passed == 1?'success':'warning'">
									
								</u-tag>
								<view class="paper-card-t">
									<!-- <span :class="item.state == 0?'blue':item.state == 1?'red':'green'">[{{item.state == 0?'待考试':item.state == 1?'待批阅':'批阅完成'}}]</span> -->
									{{item.examPaper.name}}
								</view>
								<view class="tag-area">
									<u-tag :text="item.examPaper.categoryName" plain size="mini"></u-tag>
									<u-tag
										:text="item.examPaper.limited == 1?'时长：' + item.examPaper.limitTime + '分钟':'不限时'"
										type="warning" plain size="mini"></u-tag>
								</view>
								<view class="paper-card-b">
									<view style="font-size: 12px;margin-top: 5px;color: #999">
										<view>截止日期：{{item.examPaper.deadline.substring(0,10)}}</view>
									</view>
									<view class="btn-area" v-if="item.state == 2">
										<u-button @tap.native.stop="reExam(item)" class="exam-button" type="primary"
											text="重新考试" shape="circle" size="small"></u-button>
										<!-- <u-button @click="toExam(item,2)" class="re-exam-button" type="primary" text="查看" shape="circle" size="small"></u-button> -->
									</view>
								</view>
							</view>
						</view>
						<view class="card-c card-d" v-else>
							<u-empty text="该状态暂无记录" mode="data"></u-empty>
						</view>
					</view>
				</view>

			</scroll-view>
		</view>
		<tabBar :currentPagePath="page"></tabBar>
	</view>
</template>

<script>
	import tabBar from '../../tabBarIndex.vue'
	import {
		getClassList,
		getExamList,
		getSwiperList
	} from '../../../api/educate/index.js'
	import config from '../../../common/constant.js';
	import {
		postEndExam,
		postAgainExam
	} from "../../../api/educate/wearhouse";
	export default {
		components: {tabBar},
		data() {
			return {

				page: 'pages/educate/firstPage/firstPage',
				showSelect: false,
				swiperList: [
					'/static/defaultCover.jpg', '/static/defaultCover.jpg', '/static/defaultCover.jpg'
				],
				titleList: [{
					label: '默认排序',
					value: 1,
				}],
				classList: [],
				examList: [],
				totalPage: 0,
				classParams: {
					pageNum: 1,
					pageSize: 3,
				},
				examParams: {
					pageNum: 1,
					pageSize: 10,
					state: 0
				},
				currentTab: 0,
				examSelect: [{
						name: "待考试"
					},
					{
						name: "批阅完成"
					}
				],
				role: '',
				realname: ''
			}

		},
		onLoad() {
			this.examList = []
			this.classParams.pageNum = 1
			this.examParams.pageNum = 1
			this.getSwiper()
			this.getClass()
			this.getExamList()
		},
		onShow() {

		},
		created() {
			uni.hideTabBar()
		},
		methods: {
			handleBack() {
				uni.redirectTo({
					url: '/pages/menuPage/index'
				})
			},
			loginOut() {
				uni.clearStorageSync();
				uni.clearStorage();
				uni.redirectTo({
					url: '/pages/index/index'
				})
			},
			handleBack() {
				uni.redirectTo({
					url: '/pages/menuPage/index'
				})
			},
			confirm(e) {
				this.examParams.state = e.value[0].value
				this.examParams.pageNum = 1
				this.getExamList()
				this.showSelect = false
			},

			changeState(e) {
				this.currentTab = e.index
				this.examParams.state = e.index == 0 ? 0 : 2
				this.examParams.pageNum = 1
				this.getExamList()
			},

			async getSwiper() {
				const res = await getSwiperList()
				if (res.code == 200) {
					let list = res.data.list || []
					if (list.length > 0) {
						this.swiperList = list.map(i => config.getCurrentAPI() + '/api/' + i.imgUrl) || []
					}
				} else {
					uni.$u.toast(res.message)
				}
			},

			getClass() {
				getClassList(this.classParams).then(res => {
					if (res.code == 200) {
						if (res.data && res.data.list.length > 0) {
							this.classList = res.data.list
						} else {
							this.classList = []
						}
					} else {
						uni.$u.toast(res.message)
					}
				})
			},
			getExamList() {
				getExamList(this.examParams).then(res => {
					if (res.code == 200) {
						let list = res.data.list ? res.data.list : [];
						if (res.data.pageNum != 1) {
							this.examList = this.examList.concat(list)
						} else {
							this.examList = res.data.list
						}
						this.totalPage = res.data.totalPage
					} else {
						uni.$u.toast(res.message)
					}
				})
			},

			getImageUrl(logo) {
				return logo ? config.getCurrentAPI() + '/api/' + logo : '/static/defaultCover.jpg';
			},

			toStudy(item) {
				uni.setStorageSync("prevPage_edu", '/pages/educate/firstPage/firstPage');
				uni.navigateTo({
					url: `/pages/educate/current/detail?bank=` + encodeURIComponent(JSON.stringify(item))
				})
			},

			toExam(item) {
				if (item.state == 0 && item.examPaper.deadline) {
					const deadline = item.examPaper.deadline
					const deadlineTime = new Date(deadline).getTime()
					const currentTime = new Date().getTime()
					if (currentTime > deadlineTime) {
						uni.$u.toast('已超过考试截止时间，不可重新考试')
						return
					}
				}
				if (item.state == 0) {
					uni.showModal({
						title: '提示',
						content: item.examPaper.limited == 1 ? '该考试限制时长为：' + item.examPaper.limitTime +
							'分钟，进入后开始计时，计时结束自动交卷，是否继续？' : '是否确认考试？',
						success: function(res) {
							if (res.confirm) {
								uni.setStorageSync("prevPage_edu", '/pages/educate/firstPage/firstPage');
								uni.navigateTo({
									url: `/pages/educate/firstPage/exam?bank=` + encodeURIComponent(JSON
										.stringify(item)) + `&type=` + encodeURIComponent(JSON
										.stringify(1))
								})
							} else if (res.cancel) {
								console.log('用户点击取消');
							}
						}
					})
				} else {
					uni.setStorageSync("prevPage_edu", '/pages/educate/firstPage/firstPage');
					uni.navigateTo({
						url: `/pages/educate/firstPage/exam?bank=` + encodeURIComponent(JSON.stringify(item)) +
							`&type=` + encodeURIComponent(JSON.stringify(2))
					})
				}
			},

			async reExam(item) {
				const t = this
				if (item.examPaper.deadline) {
					const deadline = item.examPaper.deadline
					const deadlineTime = new Date(deadline).getTime()
					const currentTime = new Date().getTime()
					if (currentTime > deadlineTime) {
						uni.$u.toast('已超过考试截止时间，不可重新考试')
						return
					}
				}
				uni.showModal({
					title: '提示',
					content: '是否重新考试？',
					success: async function(res) {
						if (res.confirm) {
							const res = await postAgainExam({
								paperId: item.paperId,
								studentId: uni.getStorageSync('uid_edu')
							})
							if (res.code == 200) {
								uni.$u.toast(res.message)
								t.currentTab = 0
								t.examParams.state = 0
								t.examParams.pageNum = 1
								t.getExamList()
							} else {
								uni.$u.toast(res.message)
							}
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			},

			secondsToHms(seconds) {
				seconds = Number(seconds);
				const h = Math.floor(seconds / 3600);
				const m = Math.floor(seconds % 3600 / 60);
				const s = Math.floor(seconds % 3600 % 60);

				const hDisplay = h > 0 ? String(h).padStart(2, '0') : '00';
				const mDisplay = m > 0 ? String(m).padStart(2, '0') : '00';
				const sDisplay = s > 0 ? String(s).padStart(2, '0') : '00';
				return `${hDisplay}:${mDisplay}:${sDisplay}`;
			},

			upper(e) {
				// console.log(e)
			},
			lower(e) {
				//并且让页码+1,调用获取数据的方法获取第二页数据
				this.examParams.pageNum++
				//此处调用自己获取数据列表的方法
				if (this.examParams.pageNum > this.totalPage) {
					uni.$u.toast('已加载全部数据')
					return
				}
				this.getExamList()
			},
			scrollView(e) {
				// console.log(e)
			},

			toCourses() {
				uni.switchTab({
					url: '/pages/educate/current/current'
				})
			},

		}
	}
</script>

<style lang="scss" scoped>
	.custom-navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 999;
		background: #ffffff;


		.navbar-content {
			display: flex;
			align-items: center;
			justify-content: center;
			height: 44px;
			padding-top: var(--status-bar-height);
		}

		.nav-left {
			flex-shrink: 0;
			width: 80px;
			padding-left: 15px;
			box-sizing: border-box;
		}

		.back-btn {
			display: flex;
			align-items: center;
			padding: 8px 12px 8px 0;
		}

		.back-text {
			font-size: 16px;
			color: #000000;
		}

		.navbar-title {
			flex: 1;
			font-size: 16px;
			text-align: center;
			color: #000000;
		}

		.nav-right {
			flex-shrink: 0;
			width: 80px;
		}


	}

	.page-content {
		min-height: 100vh;
		position: relative;
		overflow: hidden;
	}

	.exit-btn {
		position: absolute;
		bottom: 10rpx;
		width: 40% !important;
		height: 80rpx !important;
		z-index: 9999;
	}

	.m-p-15 {
		width: 100%;
		box-sizing: border-box;
		padding: 0 15px 0;
	}

	.card {
		width: 100%;
		margin-bottom: 30rpx;

		.card-t {
			width: 100%;
			padding: 0 6rpx;
			box-sizing: border-box;
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-bottom: 20rpx;

			.card-t-l {
				font-size: 36rpx;
				font-weight: bold;
			}

			.card-t-r {
				color: #999;
				cursor: pointer;
				font-size: 28rpx;
			}

			.uni-stat__select {
				display: flex;
				align-items: center;
				justify-content: center;
				padding: 2rpx 20rpx;
				border: 1rpx solid #ccc;
				border-radius: 99rpx;
				background: #fff;
				cursor: pointer;


				text {
					color: #999;
					font-size: 28rpx;
					margin-right: 6rpx;
				}
			}
		}

		.card-c {
			background: #fff;
			border-radius: 20rpx;
			padding: 15px;

			::v-deep .u-empty {
				margin-top: 40rpx !important;
			}

			.card-i {
				padding-bottom: 15px;
				margin-bottom: 15px;
				border-bottom: 1px solid #f0f0f0;
				position: relative;
				display: flex;
				align-items: flex-start;
				box-sizing: border-box;

				&:last-of-type {
					margin-bottom: 0;
					padding-bottom: 0;
					border-bottom: none;
				}

				.card-i-t {
					position: absolute;
					width: 250rpx;
					height: 30px;
					border-radius: 8rpx;
					line-height: 30px;
					color: #fff;
					padding: 0 10rpx;
					box-sizing: border-box;
					left: 0;
					bottom: 0;
					background: rgba(0, 0, 0, .4);
				}

				.card-i-r {
					width: 100%;
					height: 200rpx;
					margin-left: 20rpx;
					display: flex;
					flex-direction: column;
					justify-content: space-between;

					.card-i-r-t {
						view {
							font-size: 36rpx;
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

					.card-i-r-b {
						width: 100%;
						display: flex;
						align-items: center;
						justify-content: space-between;

						::v-deep .u-button {
							width: 220rpx;
							margin: 0;
							box-shadow: 3px 3px 12px rgba(51, 133, 217, .3), -2px -2px 6px #fff;
							border: 1px solid rgba(255, 255, 255, .8);
						}
					}
				}
			}
		}

		.card-d {
			background: none;
			padding: 0 0 15px;

			.paper-card {
				background: #fff;
				margin-bottom: 15px;
				padding: 15px;
				box-sizing: border-box;
				position: relative;
				border-radius: 20rpx;

				&:last-of-type {
					margin-bottom: 0;
				}
				.paper-score{
					position: absolute;
					top: 16px;
					right: 22px;
					z-index: 99;
					transform: rotate(-10deg);
				}
				.paper-card-t {
					font-size: 36rpx;
					margin-bottom: 10rpx;
					font-family: "PingFang SC";
					font-weight: 800;
					white-space: nowrap;
					overflow: hidden;
					text-overflow: ellipsis;

					.blue {
						font-size: 32rpx;
						color: #0f7ff9
					}

					.green {
						font-size: 32rpx;
						color: #5ac725
					}

					.red {
						font-size: 32rpx;
						color: #f56c6c
					}
				}

				.tag-area {
					width: 100%;
					display: flex;

					::v-deep .u-tag-wrapper {
						margin-right: 10rpx;
					}
				}

				.paper-card-b {
					display: flex;
					align-items: flex-end;
					justify-content: space-between;


					.btn-area {
						display: flex;
						align-items: center;

						::v-deep .u-button {
							width: 220rpx;
							margin: 0;
							box-shadow: 3px 3px 12px rgba(51, 133, 217, .3), -2px -2px 6px #fff;
							border: 1px solid rgba(255, 255, 255, .8);
						}
					}

					.btn-area2 {
						display: flex;
						align-items: center;

						::v-deep .u-button {
							width: 150rpx;
							margin: 0;

							&:last-of-type {
								box-shadow: 3px 3px 12px rgba(51, 133, 217, .3), -2px -2px 6px #fff;
								border: 1px solid rgba(255, 255, 255, .8);
								margin-left: 20rpx;
							}
						}
					}
				}
			}
		}
	}

	.badge span {
		text-align: center;
		width: 100%;
	}
</style>