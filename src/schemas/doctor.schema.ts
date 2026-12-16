import { Prop , Schema , SchemaFactory } from "@nestjs/mongoose";

@Schema({ timestamps: true })
export class Doctor {
    @Prop ({required:true , trim: true})
    userName: string ;

    @Prop ({required:true ,unique:true ,lowercase:true ,trim:true})
    email : string;

    @Prop ({required:true})
    password: string;

    @Prop({ unique: true, sparse: true, trim: true })
    doctorCode?: string;

    @Prop({ default: 'doctor' })
    role: string;
}
export const DoctorSchema = SchemaFactory.createForClass(Doctor);