<template>
	<view>
		<view class="tabBar_css">
			<u-tabbar
				:value="currentPagePath"
				:fixed="false"
				:placeholder="false"
				:safeAreaInsetBottom="false"
				activeColor="#48bff4"
				>
				<u-tabbar-item v-for="(item, index) in tabBarList"
					:key="index"
					:text="item.text"
					:name="item.pagePath"
					@click="click_page"
				>
				<image class="u-page__item__slot-icon" slot="inactive-icon" :src="item.iconPath"></image>
				<image class="u-page__item__slot-icon" slot="active-icon" :src="item.selectedIconPath"></image>
				</u-tabbar-item>
			</u-tabbar>
		</view>
	</view>
</template>

<script>
	import {mapGetters} from 'vuex'
	import store from '@/store/index.js'
	export default {
		name:"tabBar",
		props: {
			currentPagePath: String,
			tabBarList: {
					default: function() {
						return uni.getStorageSync('tabBarList')
					}
				},
		},
		data() {
			return {
			}
		},
		methods: {
			click_page(item){
				let page = '/' + item;
				uni.switchTab({
					url: page,
					success:function(res){
						console.log(res);
						console.log("成功")
					}
				})
			}
		}
	}
</script>

<style>
.tabBar_css{
	position: fixed;
	bottom: 0;
	background-color: red;
	z-index: 9999;
	width: 100%;
  box-shadow: 0 -3px 12px rgba(0,0,0,0.05);
}
.u-page__item__slot-icon{
	width: 24px;
	height: 24px;
}
</style>