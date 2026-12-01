// class HomeController {
//     index = (req, res) => {
//         res.render("index");
//     };
// }

// module.exports = new HomeController();

class HomeController {

    index = (req, res) => {
        res.redirect("/files");
    };

}

module.exports = new HomeController();