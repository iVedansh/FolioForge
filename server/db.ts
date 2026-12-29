import 'server-only';
import mongoose from 'mongoose';
let pending: Promise<typeof mongoose> | undefined;
export async function connect(){
 const uri=process.env.MONGODB_URI;
 if(!uri)throw Error('Database not configured');
 if(mongoose.connection.readyState===1)return;
 if(!pending)pending=mongoose.connect(uri,{serverSelectionTimeoutMS:30000,connectTimeoutMS:30000}).finally(()=>{pending=undefined;});
 await pending;
}
const schema=new mongoose.Schema({owner:{type:String,required:true,index:true},data:{type:mongoose.Schema.Types.Mixed,required:true},versions:{type:[mongoose.Schema.Types.Mixed],default:[]},historyMedia:{type:mongoose.Schema.Types.Mixed,default:{}}}, {timestamps:true});
export const Portfolio=mongoose.models.Portfolio||mongoose.model('Portfolio',schema);

const userSchema=new mongoose.Schema({email:{type:String,required:true,unique:true},name:{type:String,required:true},passwordHash:{type:String,required:true},emailVerifiedAt:Date,verificationHash:String,verificationExpires:Date,resetHash:String,resetExpires:Date,sessionVersion:{type:Number,default:0}},{timestamps:true});
export const LocalUser=mongoose.models.LocalUser||mongoose.model('LocalUser',userSchema);
const profileSchema=new mongoose.Schema({owner:{type:String,required:true,unique:true},details:{type:mongoose.Schema.Types.Mixed,required:true,default:{}},resume:{type:mongoose.Schema.Types.Mixed,default:null}},{timestamps:true});
export const AccountProfile=mongoose.models.AccountProfile||mongoose.model('AccountProfile',profileSchema);
const rateSchema=new mongoose.Schema({_id:String,count:{type:Number,required:true},expiresAt:{type:Date,required:true}},{versionKey:false});
rateSchema.index({expiresAt:1},{expireAfterSeconds:0});
export const AuthRate=mongoose.models.AuthRate||mongoose.model('AuthRate',rateSchema);
// A minimal identity tombstone revokes existing JWTs and blocks writes after deletion.
const deletedSchema=new mongoose.Schema({_id:String,deletedAt:Date,writeFence:{type:Number,default:0}},{versionKey:false});
export const DeletedAccount=mongoose.models.DeletedAccount||mongoose.model('DeletedAccount',deletedSchema);
