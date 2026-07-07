<template>
	<view>
		<view class="page-content">
			<view class="navBtn" @click="toReview()" hover-class="btn-click" :hover-stay-time="100" :hover-start-time="0">
				<view class="icon-wrapper">
					<view class="icon-bg">
						<u-image radius="16px" :show-loading="true" :src="chemicalIcon"
							mode="aspectFill">
						</u-image>
					</view>
				</view>
				<view class="cardTit">
					危化品全生命周期管理
				</view>
			</view>
			<view class="navBtn" @click="toEducate()" hover-class="btn-click" :hover-stay-time="100" :hover-start-time="0">
				<view class="icon-wrapper">
					<view class="icon-bg">
						<u-image radius="16px" :show-loading="true" :src="educateIcon"
							mode="aspectFill">
						</u-image>
					</view>
				</view>
				<view class="cardTit">
					安全教育考试
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import config from '../../common/constant.js';
	import educateIcon from '../../static/educate-icon.png'
	import chemicalIcon from '../../static/chemical-icon.png'
	export default {
		components: {},
		data() {
			return {
				educateIcon: educateIcon,
				chemicalIcon: chemicalIcon,
			}

		},
		onLoad() {
			
		},
		onShow() {
			wx.hideHomeButton()
		},
		created() {

		},
		mounted() {

		},
		methods: {
			toReview() {
			      config.switchToChemical()
			      uni.redirectTo({
			        url: '/pages/chemical/index'
			      })
			    },
			    toEducate() {
			      config.switchToEducate()
			      uni.redirectTo({
			        url: '/pages/educate/index'
			      })
			    },
		}
	}
</script>

<style lang="scss" scoped>
	.page-content {
		box-sizing: border-box;
		padding: 60rpx;
		width: 100%;
		height: 100vh;
		display: flex;
		gap: 40rpx;
		flex-direction: column;
		justify-content: center;
		background: linear-gradient(160deg, #f2f6fa 0%, #e9eef4 100%);
		position: relative;
		overflow: hidden;
		
		&::before {
			content: '';
			position: absolute;
			top: -15%;
			right: -15%;
			width: 70%;
			height: 70%;
			background: radial-gradient(circle, rgba(0, 172, 238, 0.06) 0%, transparent 55%);
			border-radius: 50%;
			pointer-events: none;
		}
		
		&::after {
			content: '';
			position: absolute;
			bottom: -15%;
			left: -15%;
			width: 70%;
			height: 70%;
			background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 55%);
			border-radius: 50%;
			pointer-events: none;
		}

		.navBtn {
			padding: 44rpx 40rpx;
			box-sizing: border-box;
			background: #ffffff;
			border-radius: 32rpx;
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 24rpx;
			position: relative;
			overflow: hidden;
			transition: all 0.25s ease;
			box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.04), 0 2rpx 4rpx rgba(0, 0, 0, 0.02);
			
			&::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 4rpx;
				background: linear-gradient(90deg, transparent 0%, #00acee 40%, #00acee 60%, transparent 100%);
				opacity: 0;
				transition: opacity 0.25s ease;
			}
			
			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 10%;
				right: 10%;
				height: 2rpx;
				background: linear-gradient(90deg, transparent 0%, rgba(0, 172, 238, 0.3) 50%, transparent 100%);
				transform: scaleX(0);
				transition: transform 0.25s ease;
			}
			
			.icon-wrapper {
				transition: transform 0.25s ease;
				
				.icon-bg {
					transition: all 0.25s ease;
				}
			}
			
			.cardTit {
				font-size: 32rpx;
				font-weight: 600;
				color: #2c3e50;
				display: flex;
				align-items: center;
				gap: 12rpx;
				transition: all 0.25s ease;
			}

			&.btn-click {
				transform: scale(0.98);
				background: #f8fafc;
				box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
				
				&::before {
					opacity: 0.1;
				}
				
				&::after {
					transform: scaleX(1);
				}
				
				.icon-wrapper {
					transform: scale(0.96);
				}
				
				.cardTit {
					color: #00acee;
					transform: translateX(4rpx);
				}
			}
			
			::v-deep .u-image{
				width: 100rpx !important;
				height: 100rpx !important;
				transition: all 0.25s ease;
				
				image{
					width: 100rpx !important;
					height: 100rpx !important;
				}
			}
		}
	}
	
	.navBtn {
		position: relative;
		
		&::before {
			content: '';
			position: absolute;
			top: 50%;
			left: 50%;
			width: 0;
			height: 0;
			border-radius: 50%;
			background: rgba(0, 172, 238, 0.15);
			transform: translate(-50%, -50%);
			transition: width 0.3s, height 0.3s;
			pointer-events: none;
			z-index: 1;
		}
		
		&:active::before {
			width: 400rpx;
			height: 400rpx;
		}
	}

</style>