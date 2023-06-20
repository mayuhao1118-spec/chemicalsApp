import {service} from '../common/request.js';
 
export function getNotice(data) {
  return service({
		url: '/app/warninfo/receive/Page',
		method: 'POST',
		data
	})
}
export function confirm(data) {
  return service({
		url: '/app/warninfo/responseById',
		method: 'GET',
		data
	})
}

export function update(data) {
  return service({
		url: '/app/warninfo/readById',
		method: 'GET',
		data
	})
}
