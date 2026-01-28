const Database = (function () {
    let instance;

    function init() {
        let data = [];

        return {
            addRecord(record) {
                data.push(record);
            },

            getRecords() {
                return data.slice();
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