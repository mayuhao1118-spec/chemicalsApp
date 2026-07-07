import {service} from '../../common/request.js';
 
export function getProjectList(id) {
  return service({
		url: '/app/item/review/approvalList?userId=' + id ,
		method: 'GET'
	})
}

export function postSignaure(data) {
  return service({
		url: '/app/item/review/approval',
		method: 'POST',
		data
	})
}

export function getApproveList(id) {
  return service({
		url: '/app/item/review/apply/List?userId=' + id ,
		method: 'GET'
	})
}

export function postApprove(data) {
  return service({
		url: '/app/item/review/apply/check',
		method: 'POST',
		data
	})
}

export function getContractList(id) {
  return service({
		url: '/app/item/review/contract/List?userId=' + id ,
		method: 'GET'
	})
}

export function postContract(data) {
  return service({
		url: '/app/item/review/contract/check',
		method: 'POST',
		data
	})
}