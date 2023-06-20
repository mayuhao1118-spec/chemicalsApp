// import Vue from 'vue'
// import Vuex from 'vuex'
// import tabBar from './modules/tabBar.js'
// import getters from './getters.js'

// Vue.use(Vuex)

// const store = new Vuex.Store({
// 	modules: {
// 		tabBar
// 	},
// 	getters
// })

// export default store
import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)
import tabBar from '@/pages/tabBar/utils/tabBar.js' // 引入刚刚创建的tabBar.js
const store = new Vuex.Store({
	state: {
		tabBarList: [],
	},
	getters: {
		getTabBarList(state) {
			console.log("state",state)
			return state;
		}
	},
	mutations:{
		// 底部tabbar
		setRoleId(state,data){
			state.tabBarList = tabBar[data];
			uni.setStorageSync('tabBarList', tabBar[data]) // 根据登录时传过来的值,存储对应的tabbarlist
		},
	}
})
export default store
