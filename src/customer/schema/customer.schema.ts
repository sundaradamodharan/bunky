import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import {Document} from 'mongoose';
 
@Schema()
export class Customer extends Document{
 
   @Prop({type:String, required:true})
   contactName:string;
 
   @Prop({type:String, required:true})
   companyName:string;
 
   @Prop({type: String, required:true})
   email:string;
   
   @Prop({type:String, required:true})
   phoneNo:string;
 
   @Prop({type:String,required:true})
   jobTitle:string;
 
}
export const CustomerSchema = SchemaFactory.createForClass(Customer);
CustomerSchema.index({email:1,phoneNo:-1},{unique:true});