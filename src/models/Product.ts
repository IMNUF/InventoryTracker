
// export: MAKES THE CLASS AVAILABLE FOR USE IN OTHER TYPESCRIPT FILES.
// abstract: ENSURES YOU CANNOT CREATE A PRODUCT DIRECTLY USING new Product().
// class Product: DEFINES A BLUEPRINT THAT OTHER CLASSES CAN EXTEND.
// HENCE, ONE MUST CREATE A PHYSICAL OR DIGITAL PRODUCT TO CUSTOMIZE IT.

export abstract class Product {

// ENCAPSULATION: ONE OF THE FOUR CORE PRINCIPLES OF OBJECT-ORIENTED PROGRAMMING.
// private: ENSURES THE PRICE CAN ONLY BE ACCESSED OR CHANGED THROUGH OUR OWN RULES.
    private _price: number;

// DECLARING THE PROPERTIES OUTSIDE THE CONSTRUCTOR.
// public: MAKES THESE PROPERTIES ACCESSIBLE OUTSIDE THE CLASS.
// readonly: ALLOWS THE PROPERTIES TO BE READ BUT NOT REASSIGNED AFTER INITIALIZATION.
    public readonly sku: string;
    public readonly name: string;

// THE CONSTRUCTOR IS A SPECIAL METHOD THAT RUNS AUTOMATICALLY
// WHEN A NEW OBJECT IS CREATED FROM A CLASS.
// IT RECEIVES THE INITIAL VALUES NEEDED TO CREATE THE OBJECT.

    constructor(
        sku: string,
        name: string,
        price: number
    ) {

// INITIALIZE THE SKU AND NAME PROPERTIES.
// this REFERS TO THE CURRENT OBJECT BEING CREATED.
        this.sku = sku;
        this.name = name;

// CONDITION: CHECK IF THE PRICE IS LESS THAN ZERO.
// throw new Error STOPS THE CREATION OF THE OBJECT IF THE CONDITION IS TRUE.
        if (price < 0) {
            throw new Error(`Price cannot be lesser than 0 (got ${price})`);
        }

// STORE THE VALIDATED PRICE IN THE PRIVATE _price PROPERTY.
        this._price = price;
    }

// GETTER: PROVIDES READ-ONLY ACCESS TO THE PRIVATE _price PROPERTY.
    get price(): number {
        return this._price;
    }

// PROTECTED: THIS METHOD CAN ONLY BE ACCESSED INSIDE THIS CLASS
// AND ITS SUBCLASSES.
// STATIC: BELONGS TO THE CLASS ITSELF RATHER THAN AN INDIVIDUAL OBJECT.
// THIS METHOD ROUNDS A MONETARY AMOUNT TO TWO DECIMAL PLACES.

    protected static roundMoney(amount: number): number {
        return Math.round(amount * 100) / 100;
    }

// DEFAULT TAX RATE FOR A GENERIC PRODUCT IS ZERO.
// SUBCLASSES CAN DEFINE THEIR OWN TAX RATE.
    protected static readonly DEFAULT_TAX_RATE = 0;

// CALCULATES THE FINAL PRICE INCLUDING TAX.
// SUBCLASSES CAN OVERRIDE THIS METHOD WITH THEIR OWN RULES.
    getPriceWithTax(): number {
        return Product.roundMoney(
            this.price * (1 + Product.DEFAULT_TAX_RATE)
        );
    }

// RETURNS THE PRODUCT'S DETAILS.
// SUBCLASSES CAN EXTEND THIS METHOD USING super.displayDetails()
// AND ADD THEIR OWN DETAILS.
    displayDetails(): string {
        return `[${this.sku}] ${this.name} - $${this.price.toFixed(2)}`;
    }
}
