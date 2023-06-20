const CONFIG = {
	// 开发环境配置
	development: {
		// baseUrl: 'http://121.239.169.30:13001',
		baseUrl: 'http://192.168.0.38:8086',
	},
	// 生产环境配置
	production: {
		baseUrl: 'http://192.168.0.38:8086',
		
	}
 
};
export default CONFIG[process.env.NODE_ENV];