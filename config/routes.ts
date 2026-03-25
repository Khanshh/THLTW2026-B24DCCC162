export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},


	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		component: './TodoList',
	},
	{
		path: '/bt1',
		name: 'BT1/20-01-2026',
		component: './BT1',
	},
	{
		name: 'Quản Lý Văn Bằng',
		path: '/quan-ly',
		routes: [
			{
				name: 'Cấu Hình Biểu Mẫu',
				path: 'bieu-mau',
				component: './QuanLy/BieuMau',
			},
			{
				name: 'Sổ Văn Bằng',
				path: 'so-van-bang',
				component: './QuanLy/SoVanBang',
			},
			{
				name: 'Quyết Định Tốt Nghiệp',
				path: 'quyet-dinh',
				component: './QuanLy/QuyetDinh',
			},
			{
				name: 'Cấp Văn Bằng',
				path: 'van-bang',
				component: './QuanLy/VanBang',
			},
		],
	},
	{
		path: '/tra-cuu',
		name: 'Tra Cứu Văn Bằng',
		component: './TraCuu',
	},



	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
