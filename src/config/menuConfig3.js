const menuList3 = [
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
        title: '志愿者审核',
        key: '/check/volunteer',
        icon: 'smile'
    },
    {
        title: '疫情信息审核',
        key: '/check/epidemic',
        icon: 'medicine-box',
        children: [ // 子菜单列表
            {
                title: '核酸检测审核',
                key: '/check/epidemic/detect',
                icon: 'search'
            }
        ]
    }
];
export default menuList3