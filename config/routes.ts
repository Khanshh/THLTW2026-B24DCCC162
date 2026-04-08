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

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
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
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/bt1',
		name: 'BT1/20-01-2026',
		icon: 'ShoppingCartOutlined',
		component: './BT1',
	},
	{
		path: '/kham-pha-diem-den',
		name: 'Khám phá điểm đến',
		icon: 'CompassOutlined',
		component: './KhamPhaDiemDen',
	},
	{
		path: '/tao-lich-trinh',
		name: 'Tạo lịch trình',
		icon: 'CalendarOutlined',
		component: './TaoLichTrinh',
	},
	{
		path: '/quan-ly-ngan-sach',
		name: 'Quản lý ngân sách',
		icon: 'DollarOutlined',
		component: './QuanLyNganSach',
	},

	// ADMIN MENU
	{
		name: 'Admin - Quản lý',
		path: '/admin',
		icon: 'crown',
		routes: [
			{
				name: 'Thống kê tổng quan',
				path: 'thong-ke',
				component: './Admin/ThongKe',
			},
			{
				name: 'Quản lý điểm đến',
				path: 'quan-ly-diem-den',
				component: './Admin/QuanLyDiemDen',
			},
		],
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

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
