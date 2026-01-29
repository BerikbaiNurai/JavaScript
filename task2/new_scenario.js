const AppSettings = (function() {
    let instance;

    function init() {
        let theme = "light";
        let language = "en";

        return {
            getTheme() {
                return theme;
            },

            setTheme(newTheme) {
                theme = newTheme;
            },

            getLanguage() {
                return language;
            }
        };
    }

    return {
        getInstance() {
            if (!instance) {
                instance = init();
            }
            return instance;
        }
    };
<<<<<<< Updated upstream
})();
=======
})();

const s1 = AppSettings.getInstance();
s1.setTheme("dark");

const s2 = AppSettings.getInstance();
console.log("Current theme:", s2.getTheme());
>>>>>>> Stashed changes
