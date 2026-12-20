export const mfConfig = {
	name: 'home_app',
	exposes: {},
	remotes: {
		pdp: 'pdp@http://localhost:3001/remoteEntry.js',
	},
	shared: {
		react: {
			singleton: true,
		},
		'react-dom': {
			singleton: true,
		},
	},
	dts: false,
};
