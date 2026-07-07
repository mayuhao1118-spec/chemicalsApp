import {service} from '../../common/request.js';
 
export function login(data) {
  return service({
		url: '/api/app/account/login',
		method: 'POST',
		data
	})
}

export function loginOut(data) {
	return service({
		url: '/api/app/account/logout',
		method: 'POST',
		data
	})
}

export function getUserInfo() {
	return service({
		url: '/api/app/config/getConfigByUser',
		method: 'GET'
	})
}

export function getLastApp(data) {
  return service({
		url: '/app/version/last',
		method: 'POST',
		data
	})
}

export function getHazmatByCode(data) {
	return service({
		url: '/api/app/hazmat/getHazmatByCode',
		method: 'GET',
		data
	})
}

export function getHazmatFlowByUser(data) {
	return service({
		url: '/api/app/hazmat-flow/getHazmatFlowByUser',
		method: 'GET',
		data
	})
}

export function getProductFlowByUser(data) {
	return service({
		url: '/api/app/product-flow/getProductFlowByUser',
		method: 'GET',
		data
	})
}

export function getHazmatFlowByCode(data) {
	return service({
		url: '/api/app/hazmat-flow/getHazmatFlowByCode',
		method: 'GET',
		data
	})
}

// 领用
export function postHazmatUse(hazmatId,used) {
	return service({
		url: `/api/app/hazmat/hazmatUse/${hazmatId}?used=${used}`,
		method: 'POST',
	})
}

// 归还
export function postHazmatReturn(data) {
	return service({
		url: '/api/app/hazmat/hazmatReturn',
		method: 'POST',
		data
	})
}

// 用尽登记
export function postHazmatUsed(hazmatId) {
	return service({
		url: `/api/app/hazmat/hazmatUsed/${hazmatId}`,
		method: 'POST',
	})
}

// 原材料二维码作废
export function postHazmatDiscard(hazmatId) {
	return service({
		url: `/api/app/hazmat/hazmatDiscard/${hazmatId}`,
		method: 'POST',
	})
}

export function getProductByCode(data) {
	return service({
		url: '/api/app/product/getProductByCode',
		method: 'GET',
		data
	})
}

// 成品销售
export function postProductDiscard(productId) {
	return service({
		url: `/api/app/product/productDiscard/${productId}`,
		method: 'POST',
	})
}

// 成品二维码作废
export function postProductSold(productId) {
	return service({
		url: `/api/app/product/productSold/${productId}`,
		method: 'POST',
	})
}

// 重置密码
export function resetPwd(data) {
	return service({
		url: '/api/app/user/resetPwd',
		method: 'PUT',
		data
	})
}