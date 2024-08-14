
	let VUE_APP_BASE_URL= null;
	if (process.env.NODE_ENV == 'development') {
		VUE_APP_BASE_URL = 'http://192.168.2.15:8082'
		// VUE_APP_BASE_URL = 'http://117.190.40.54:6622/edu'
		// VUE_APP_BASE_URL = 'http://47.108.222.15:8000'
	}else {
		// VUE_APP_BASE_URL = 'http://192.168.2.15:8082'
		// 正式环境
		// VUE_APP_BASE_URL = 'http://47.108.222.15:8000'
		// 国泰
		VUE_APP_BASE_URL = 'http://117.190.40.54:6622/edu'
	}

export default VUE_APP_BASE_URL