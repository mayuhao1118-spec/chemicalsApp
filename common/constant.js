
	let VUE_APP_BASE_URL= null;
	if (process.env.NODE_ENV == 'development') {
		VUE_APP_BASE_URL = 'http://sms.sinanoaq.cn/api'
		// VUE_APP_BASE_URL = 'http://121.239.169.30:13001'
	}else {
		// VUE_APP_BASE_URL = 'http://192.168.0.47:8086'
		VUE_APP_BASE_URL = 'http://sms.sinanoaq.cn/api'
	}

export default VUE_APP_BASE_URL