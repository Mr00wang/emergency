const menuList1 = [
    {
        title: '首页', // 菜单标题名称
        key: '/information/home', // 对应的path
        icon: 'home', // 图标名称
        isPublic: true, // 公开的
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
                title: '核酸检测',
                key: '/information/epidemic/detect',
                icon: 'search'
            }
        ]
    },
];

export default menuList1