const CONFIG = {
	// 开发环境配置
	development: {
		// baseUrl: 'http://121.239.169.30:13001',
		baseUrl: 'http://192.168.2.15:8082',
	},
	// 生产环境配置
	production: {
		baseUrl: 'http://47.108.222.15:8000',
		
	}
 
};
export default CONFIG[process.env.NODE_ENV];