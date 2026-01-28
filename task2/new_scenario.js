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
})();