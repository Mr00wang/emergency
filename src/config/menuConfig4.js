const menuList4 = [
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
        title: '志愿者统计',
        key: '/statistical/volunteer',
        icon: 'smile'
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
    }
];

export default menuList4
