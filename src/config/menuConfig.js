const menuList = [
    {
        title: '首页', // 菜单标题名称
        key: '/information/home', // 对应的path
        icon: 'home', // 图标名称
    },
    {
        title: '信息管理', // 菜单标题名称
        key: '/information', // 对应的path
        icon: 'schedule', // 图标名称
    },
    {
        title: '求助信息',
        key: '/information/help',
        icon: 'heart',
    },
    {
        title: '应急信息',
        key: '/information/emergency',
        icon: 'alert',
    },
    {
        title: '应急资源',
        key: '/information/goods',
        icon: 'shop'
    },
    {
        title: '疫情信息',
        key: '/information/epidemic',
        icon: 'medicine-box',
        children: [ // 子菜单列表
            {
                title: '核算检测',
                key: '/information/epidemic/detect',
                icon: 'search'
            }
        ]
    },
    {
        title: '人员管理',
        key: '/people',
        icon: 'apartment',
    },
    {
        title: '用户管理', // 菜单标题名称
        key: '/people/user', // 对应的path
        icon: 'user', // 图标名称
    },
    {
        title: '权限管理',
        key: '/people/role',
        icon: 'team',
    },
    {
        title: '志愿者管理',
        key: '/people/volunteer',
        icon: 'smile',
    },
    {
        title: '审核管理',
        key: '/check',
        icon: 'audit',
    },
    {
        title: '求助信息审核',
        key: '/check/help',
        icon: 'heart',
    },
    {
        title: '应急信息审核',
        key: '/check/emergency',
        icon: 'alert',
    },
    {
        title: '应急资源审核',
        key: '/check/goods',
        icon: 'shop'
    },
    {
        title: '疫情信息审核',
        key: '/check/epidemic',
        icon: 'medicine-box',
        children: [ // 子菜单列表
            {
                title: '核算检测审核',
                key: '/check/epidemic/detect',
                icon: 'search'
            }
        ]
    },
    {
        title: '志愿者审核',
        key: '/check/volunteer',
        icon: 'smile'
    },
    {
        title: '数据统计',
        key: '/statistical',
        icon: 'line-chart'
    },
    {
        title: '求助信息统计',
        key: '/statistical/help',
        icon: 'heart',
        children: [ // 子菜单列表
            {
                title: '求助信息统计',
                key: '/statistical/help/look',
                icon: 'search'
            },
            {
                title: '求助信息地图',
                key: '/statistical/help/map',
                icon: 'compass'
            }
        ]
    },
    {
        title: '应急信息统计',
        key: '/statistical/emergency',
        icon: 'alert',
    },
    {
        title: '应急资源统计',
        key: '/statistical/goods',
        icon: 'shop'
    },
    {
        title: '疫情信息统计',
        key: '/statistical/epidemic',
        icon: 'medicine-box',
        children: [ // 子菜单列表
            {
                title: '核酸检测统计',
                key: '/statistical/epidemic/detect',
                icon: 'search'
            },
            {
                title: '核酸检测地图',
                key: '/statistical/epidemic/map',
                icon: 'compass'
            }
        ]
    },
    {
        title: '志愿者统计',
        key: '/statistical/volunteer',
        icon: 'smile'
    },
];

export default menuList