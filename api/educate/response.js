import {service} from '../../common/request.js';
 
export function getResponse(data) {
  return service({
		url: '/app/warninfo/person/response',
		method: 'POST',
		data
	})
}

export function getDetail(data) {
  return service({
		url: '/app/warninfo/detailsByWarnLogId',
		method: 'GET',
		data
	})
}