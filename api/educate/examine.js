import {service} from '../../common/request.js';
 
export function getExamine(data) {
  return service({
		url: '/app/warninfo/review/Page',
		method: 'POST',
		data
	})
}

export function submit(data) {
  return service({
		url: '/app/warninfo/review/submit',
		method: 'POST',
		data
	})
}