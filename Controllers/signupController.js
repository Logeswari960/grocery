const User=require("./../Models/userModel");
const signupUser=async(req,res)=>{
    try{
        const{firstname,lastname,email,phone,password}=req.body;
        const name = `${firstname} ${lastname}`;
        console.log('📝 SIGNUP REQUEST:', { firstname, lastname, email, phone });
        
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log('❌ USER ALREADY EXISTS:', email);
            return res.status(400).json({ message: "User with this email already exists" });
        }
        
        const newUser=new User({
            name,
            email,
            password,
            role: "user"
        });
        const savedUser=await newUser.save();
        console.log('✅ USER SAVED TO MONGODB:', {
            id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            role: savedUser.role,
            createdAt: savedUser.createdAt
        });
        
        // Show all users in database
        const allUsers = await User.find();
        console.log('👥 ALL USERS IN DATABASE:', allUsers.length, 'total users');
        allUsers.forEach((user, index) => {
            console.log(`   ${index + 1}. ${user.name} (${user.email}) - ${user.role}`);
        });
        
        res.status(201).json({message:"User Registered successfully",data:savedUser});
    }
    catch(error)
    {
        console.error('❌ SIGNUP ERROR:', error.message);
        res.status(500).json({message:"Internal Server Error",error:error.message});
    }

};
// Admin Signup
const signupAdmin = async (req, res) => {
    try {
        const { firstname, lastname, email, phone, password } = req.body;
        const name = `${firstname} ${lastname}`;
        console.log('👑 ADMIN SIGNUP REQUEST:', { firstname, lastname, email, phone });
        
        // Check if admin already exists
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) {
            console.log('❌ ADMIN ALREADY EXISTS:', email);
            return res.status(400).json({ message: "Admin with this email already exists" });
        }
        
        const newAdmin = new User({
            name,
            email,
            password,
            role: "admin"
        });
        const savedAdmin = await newAdmin.save();
        console.log('✅ ADMIN SAVED TO MONGODB:', {
            id: savedAdmin._id,
            name: savedAdmin.name,
            email: savedAdmin.email,
            role: savedAdmin.role,
            createdAt: savedAdmin.createdAt
        });
        
        // Show all users in database
        const allUsers = await User.find();
        console.log('👥 ALL USERS IN DATABASE:', allUsers.length, 'total users');
        const admins = allUsers.filter(u => u.role === 'admin');
        const users = allUsers.filter(u => u.role === 'user');
        console.log(`   👑 Admins: ${admins.length}`);
        console.log(`   👤 Users: ${users.length}`);
        
        res.status(201).json({ message: "Admin Registered successfully", data: savedAdmin });
    } catch (error) {
        console.error('❌ ADMIN SIGNUP ERROR:', error.message);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

module.exports={
    signupUser,
    signupAdmin
}

