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
<<<<<<< Updated upstream
})();
=======
})();

const db1 = Database.getInstance();
db1.addRecord("User1");

const db2 = Database.getInstance();
console.log("Database records:", db2.getRecords());
>>>>>>> Stashed changes
