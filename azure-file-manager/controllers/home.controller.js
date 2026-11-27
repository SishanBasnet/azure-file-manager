
class HomeController {

    index = (req, res) => {
        res.send("Azure Cloud File Manager is running!");
    };

}

module.exports = new HomeController();
