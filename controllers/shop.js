exports.getProducts = (req, res, next) => {
    res.render('shop/index', {
        pageName: 'Index',
        path: 'index'
    });
}