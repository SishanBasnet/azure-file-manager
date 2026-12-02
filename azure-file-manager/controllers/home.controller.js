// class HomeController {
//     index = (req, res) => {
//         res.render("index");
//     };
// }

// module.exports = new HomeController();


class HomeController {

    index = (req, res) => {
        if (req.session.userId) {
            return res.redirect("/files");
        }

        return res.redirect("/auth/login");
    };

}

module.exports = new HomeController();
