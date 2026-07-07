import {service} from '../../common/request.js';
 
export function getInfo(data) {
  return service({
		url: '/app/warninfo/waitForPublish/Page',
		method: 'POST',
		data
	})
}

export function publishInfo(data) {
  return service({
		url: '/app/warninfo/publishById',
		method: 'GET',
		data
	})
}