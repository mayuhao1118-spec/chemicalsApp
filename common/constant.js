const API_CONFIG = {
  // 开发环境
  develop: {
    // chemical: 'http://192.168.2.152:8083',
    // educate: 'http://192.168.2.152:8082/api'
	chemical: 'https://zkd.sinanoaq.cn/weapi',
	educate: 'https://zkd.sinanoaq.cn/examapi/api'
  },
  // 生产环境
  production: {
    chemical: 'https://zkd.sinanoaq.cn/weapi',
    educate: 'https://zkd.sinanoaq.cn/examapi/api'
  }
};

const isDev = wx.getAccountInfoSync().miniProgram.envVersion === 'develop';
const currentConfig = isDev ? API_CONFIG.develop : API_CONFIG.production;

let currentType = 'chemical';  // 默认为 chemical
let currentAPI = currentConfig[currentType];

// 导出配置
export default {
  getCurrentType() {
    return currentType;
  },
  getCurrentAPI() {
    return currentAPI;
  },
  
  switchToChemical() {
    currentType = 'chemical';
    currentAPI = currentConfig.chemical;
    return {
      type: currentType,
      url: currentAPI
    };
  },
  
  switchToEducate() {
    currentType = 'educate';
    currentAPI = currentConfig.educate;
    return {
      type: currentType,
      url: currentAPI
    };
  },
  switchTo(type) {
    if (type === 'chemical' || type === 'educate') {
      currentType = type;
      currentAPI = currentConfig[type];
      return {
        type: currentType,
        url: currentAPI
      };
    }
    console.error(`无效的 API 类型: ${type}`);
    return {
      type: currentType,
      url: currentAPI
    };
  },
  
  getAPIByType(type) {
    return currentConfig[type] || currentConfig.chemical;
  },
  getConfig() {
    return {
      currentType,
      currentAPI,
      isDev,
      availableTypes: Object.keys(currentConfig)
    };
  }
};