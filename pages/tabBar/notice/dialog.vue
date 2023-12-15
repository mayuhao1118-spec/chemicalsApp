<template>
	<view>
		<u-popup :show="show" @open="open" mode="center" customStyle="border-radius: 16rpx">
			<view class="dialog">
				<view class="head">
					<text><b>回执</b></text>
					<u-icon name="close" color="#black" size="18" @click="close" ></u-icon>
				</view>
				<text class="content">确认已经安排部署？</text>
				<view class="bottom">
					<u-button @click="close" style="width: 70px; margin-left: 40px;">取消</u-button>
					<u-button style="width: 130px" type="primary" @click="$noMoreClicks(confirm)">确认已安全部署</u-button>
				</view>
			</view>
		</u-popup>
	</view>	
</template>

<script>
	import { confirm } from '../../../api/notice';
	export default {
		data() {
			return {
				show:false,
				id: '',
				noClick:true,
			}
		},

		methods: {
			open() {
				this.show = true; 
				console.log("id",this.id);
			},
			close(){
				this.$emit('close');
				this.show = false; 
			},
			confirm() {
				//确认调接口
				confirm({id: this.id}).then(res => {
					if(res.code == 100) {
						uni.showToast({
							icon: "none",
							title: '部署成功'
						});
						this.$emit('close');
						this.show = false;
					}
				});
			}
		}
	}
</script>

<style>
.dialog{
	display: flex;
	flex-direction: column;
	width: 250px;
	height: 170px;
}
.head{
	font-size: 16px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 10px 10px;
}
.content{
	padding: 20px 10px;
}
.bottom{
	margin-top: 10px;
	display: flex;
}
</style>