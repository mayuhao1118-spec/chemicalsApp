import {service} from '../../common/request.js';
 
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

export function measureList(data) {
  return service({
		url: '/response/measure/page',
		method: 'POST',
		data
	})
}

export function submitMeasures(data) {
  return service({
		url: '/app/warninfo/responseMeasure/submit',
		method: 'POST',
		data
	})
}

export function getPublished(data) {
  return service({
		url: '/app/warninfo/published/Page',
		method: 'POST',
		data
	})
}

export function getMeasureDetail(data) {
  return service({
		url: '/app/warninfo/responseMeasure/get',
		method: 'POST',
		data
	})
}

export function getResponseDetail(data) {
  return service({
		url: '/app/warninfo/responses/page',
		method: 'POST',
		data
	})
}