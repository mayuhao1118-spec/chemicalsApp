import {service} from '../../common/request.js';
 
export function getProclaimList(id) {
  return service({
		url: '/app/item/review/proclaim/List?userId=' + id ,
		method: 'GET'
	})
}

export function postProclaimSignaure(data) {
  return service({
		url: '/app/item/review/proclaim/check',
		method: 'POST',
		data
	})
}