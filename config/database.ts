module.exports = ({env}) => ({
	connection: {
	client: 'postgres',
	connection: {
		host: env ('DATABSE_HOST', '127.0.0.1'),
		port: env ('DATABSE_PORT', '5432'),
		database: env ('DATABSE_NAME', 'strapi_db'),
		user: env ('DATABSE_USERNAME', 'strapi_user'),
		password: env ('DATABSE_PASSWORD', 'Dein_Passwort'),
		ssl: false,
		},
	},
});	
