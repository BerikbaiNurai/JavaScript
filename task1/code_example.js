var userManager = {
    users: [],
    addUser: function(name, email) {
        var user = {
            id: this.users.length + 1,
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

function createUserManager() {
    var users = [];

    return {
        add: function(name, email) {
            var user = {
                id: users.length + 1,
                name: name,
                email: email
            };

            users.push(user);
            return user;
        },

        find: function(id) {
            return users.find(function(u) {return u.id === id; });
        }
    };
}

var UserManager = (function() {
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

userManager.addUser("Nuray", "nurajberikbaj@gmail.com");
console.log("All users:", userManager.getAllUsers());

const manager2 = createUserManager();
manager2.add("Aliya", "aliya@gmail.com");
console.log("Factory users:", manager2.find(1));

const s1 = UserManager.getInstance();
s1.addUser("Dias", "dias@gmail.com");

const s2 = UserManager.getInstance();
console.log("Singleton users:", s2.getUsers());