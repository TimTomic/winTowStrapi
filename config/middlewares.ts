export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
{
	name: 'strapi::cors',
	config: {
		enable: true,
		origin:['*'],
		headers: '*',
		methods: ['GET','POST','PUT','DELETE','HEAD','PATCH','OPTIONS'],
	},
},
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
