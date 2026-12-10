const log = console.log.bind()

class User{
    constructor(name , age){
        this.name = name
        this.age = age
    }
    getInfo(){
        return `${this.name} Возраст: ${this.age}`
    }
}
let user = new User("Arab", 17)
let user2 = new User("Durov", 24)
log(user, user2)

class Admin extends User{
    constructor(name, age, isAdmin){
        super(name, age)
        this.isAdmin = isAdmin
    }
}
let admin = new Admin("Changan", 26, true)
log(admin)

class Granta{
    constructor(brand,model,year){
        this.brand = brand
        this.model = model
        this.year = year
    }
}
let granta = new Granta("Lada", "Granta", 2026)
log(granta)
class GrantaFL extends Granta{
    constructor(brand, model, year, options){
        super(brand,model,year)
        this.options = options
    }
}
let grantaFL = new GrantaFL("Lada", "Granta", 2026, "FL")
log(grantaFL)


class Phone{
    constructor(brand){
        this.brand = brand
    }
    getBrand(){
        return `Брэнд: ${this.brand}`
    }
}
class Iphone extends Phone{
    constructor(brand, model, color, storage){
        super(brand)
        this.model = model
        this.color = color
        this.storage = storage
    }
}
class Samsung extends Phone{
    constructor(brand, model, color, storage){
        super(brand)
        this.model = model
        this.color = color
        this.storage = storage
    }
}
let iphone = new Iphone("iphone", "13 pro max", "black", 512)
let samsung = new Samsung("Samsung", "S25", "White", 256)
log(iphone, samsung)
log(iphone.getBrand())
log(samsung.getBrand())