import {service} from '../common/request.js';
 
export function login(data) {
  return service({
		url: '/account/auth/login',
		method: 'POST',
		data
	})
}

export function getLastApp(data) {
  return service({
		url: '/app/version/last',
		method: 'POST',
		data
	})
}