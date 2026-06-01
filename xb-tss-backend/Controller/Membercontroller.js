import Member from "../Model/Member.js";

export const CreateMember = async(req , res) =>{
    try {
        const newMember = new Member(req.body);
        const {email} = newMember;
        const MemberExist = await Member.findOne({email})
        if(MemberExist){
            return res.status(400).json({message : "Member already exist."});
        }
        const savedData = await newMember.save();
        
        res.status(201).json({message:"Member Created Successfuly", Member: savedData});

    } catch (error) {
       return res.status(500).json({message:"Error While creating Member", error})
    }
}

export const getMember = async(req , res)=>{
    try {
        const memberData =await Member.find()
        if(!memberData) {
            return res.status(404).json("Member Not Found!")
        }
        return res.status(201).json(memberData)
    } catch (error) {
        console.log(error)
    }
}


export const getMemberId = async(req , res)=>{
    try {
        const {id} = req.params
        const memberData =await Member.findById(id)
        if(!memberData) {
            return res.status(404).json("Member Not Found!")
        }
        return res.status(201).json(memberData)
    } catch (error) {
        console.log(error)
    }
}

export const UpdateMember = async(req , res) =>{
    try {
        const {id} = req.params
        const UpdatedMember = await Member.findByIdAndUpdate(id, req.body, {new: true})
        if(!UpdatedMember) {
            return res.status(404).json({message:"Borower Not Found!"})
        }
        return res.status(201).json(UpdatedMember)
    } catch (error) {
       return res.status(404).json({message:"error while updating member"},error) 
    }
}

export const deleteMember = async(req , res) =>{
    try {
        const {id} = req.params
        const deletedMember = await Member.findByIdAndDelete(id)
        if(!deletedMember) {
            return res.status(404).json({message:"Borower Not Found!"})
        }
        return res.status(201).json("Member Deleted !")
    } catch (error) {
       return res.status(404).json(error) 
    }
}
