var userManager = {
    users: [],
    addUser: function(name, email) {
        var user = {
            id: this.users.lemgth + 1,
            name: name,
            email: email,
            createdAt: new Date()
        };

        this.users.push(user);
        return user;
    },

    findUser: function(id) {
        for (var i = 0; i < this.users.length; i ++) {
            if (this.users[i].id === id) {
                return this.users[i];
            }
        }
        
        return null;
    },

    getAllUsers: function() {
        return this.users.slice();
    }
};

function createUsermanager() {
    var users = [];

    return {
        add: function(name, email) {
            var user = {
                id: users.length + 1,
                name: name,
                email: email
            };

            user.push(user);
            return user;
        },

        find: function(id) {
            return users.find(function(u) {return u.id === id; });
        }
    };
}

var userManager = (function() {
    var instance;
    var users = [];

    function init() {
        return {
            addUser: function(name, email) {
                var user = {id: users.length + 1, name: name, email: email};
                users.push(user);
                return user;
            },

            getUsers: function() {
                return users.slice();
            }
        };
    }

    return {
        getInstance: function() {
            if (!instance) {
                instance = init();
            }
            return instance;
        }
    };
})();