import mongoose , {model, Schema } from "mongoose";
 import {config} from "dotenv"
interface Item {
    Name : string 
}

let ItemSchema  = new Schema<Item>({

    Name : {type: String }
})
const itemModel = model<Item>("items", ItemSchema)
beforeAll(async ()=>{


    config()

     
    mongoose.connect(process.env["MONGODB_URI"] as string , {
        dbName : "test"
    } ) 
    
    for(let i = 0; i != 10 ; i++){

        const item = new itemModel({
            Name : "test" + i
        })
        await item.save()

    }
})


test("should find gt 1 " , async()=>{

    const items  =  await itemModel.find({}).exec()

    expect(items).not.toBeNull()
})

afterAll(async ()=>{
   
    await  mongoose.disconnect()
})