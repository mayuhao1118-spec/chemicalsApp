import config from './constant.js';

export function service(options = {}) {
  const currentBaseURL = config.getCurrentAPI();
  options.url = `${currentBaseURL}${options.url}`;
  
  // 配置请求头
  const currentType = config.getCurrentType()
  console.log(`[Request] 当前API类型: ${config.getCurrentType()}, URL: ${currentBaseURL}`);
  if(currentType == 'chemical'){
	  if(uni.getStorageSync('tk')){
	    options.header = {
	      'Content-type': options.header || 'application/json',
	      'Authorization': uni.getStorageSync('tk'),
	    };
	  } else {
	    options.header = {
	      'Content-type': options.header || 'application/json',
	      'Authorization': ''
	    };
	  }
	  
	  return new Promise((resolved, rejected) => {
	    options.success = (res) => {
	      if(Number(res.data.code) == 403 || Number(res.data.code) == 401){
	        uni.showToast({
	          icon: 'none',
	          duration: 2000,
	          position: 'top',
	          title: `${res.data.message}`
	        });
	        rejected(res.data.msg);
	        setTimeout(() => {
	          uni.clearStorageSync();
	          uni.clearStorage();
	          uni.navigateTo({
	            url: '/pages/chemical/index'
	          })
	        }, 2000)
	      } else if(Number(res.data.code) == 200) {
	        if(res.data.msg == '您点击太快了,请稍后尝试'){
	          uni.showToast({
	            icon: 'none',
	            duration: 2000,
	            position: 'top',
	            title: `${res.data.message}`
	          });
	        }
	      }
	      resolved(res.data);
	    }
	    options.fail = (err) => {
	      uni.showToast({
	        icon: "none",
	        title: '服务响应失败'
	      });
	      uni.clearStorageSync()
	      uni.clearStorage()
	      uni.navigateTo({
	        url: '/pages/chemical/index'
	      })
	      rejected(err); 
	    }
	    uni.request(options);
	  });
  }else{
	  if(uni.getStorageSync('tk_edu')){
	    options.header = {
	      'Content-type': options.header || 'application/json',
	      'Authorization': uni.getStorageSync('tk_edu'),
	    };
	  } else {
	    options.header = {
	      'Content-type': options.header || 'application/json',
	      'Authorization': ''
	    };
	  }
	  
	  return new Promise((resolved, rejected) => {
	    options.success = (res) => {
	      if(Number(res.data.code) == 403 || Number(res.data.code) == 401){
	        uni.showToast({
	          icon: 'none',
	          duration: 2000,
	          position: 'top',
	          title: `${res.data.message}`
	        });
	        rejected(res.data.msg);
	        setTimeout(() => {
	          uni.clearStorageSync();
	          uni.clearStorage();
	          uni.navigateTo({
	            url: '/pages/educate/index'
	          })
	        }, 2000)
	      } else if(Number(res.data.code) == 200) {
	        if(res.data.msg == '您点击太快了,请稍后尝试'){
	          uni.showToast({
	            icon: 'none',
	            duration: 2000,
	            position: 'top',
	            title: `${res.data.message}`
	          });
	        }
	      }
	      resolved(res.data);
	    }
	    options.fail = (err) => {
	      uni.showToast({
	        icon: "none",
	        title: '服务响应失败'
	      });
	      uni.clearStorageSync()
	      uni.clearStorage()
	      uni.navigateTo({
	        url: '/pages/educate/index'
	      })
	      rejected(err); 
	    }
	    uni.request(options);
	  });
  }
}