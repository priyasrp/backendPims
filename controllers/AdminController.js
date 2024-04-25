const Complaint = require('../models/Complaint');

const AdminController = {
    dashboard: async (req, res) =>{
        try {
            const allComplaints = await Complaint.find();
            const formatDate = (dateString)  =>{
                const date = new Date(dateString);
                const options = { 
                    day: 'numeric', 
                    month: 'short', 
                    year: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit', 
                    weekday: 'short'
                };
                const formattedDate = date.toLocaleString('en-US', options);
                return formattedDate;
            }
            const data = {
                title: 'Admin Dashboard',
                message: 'Welcome, administrator!',
                allComplaints: allComplaints  ,
                formatDate: formatDate
            };
            res.render('dashboard', data);
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    },
    statuschange: async (req, res) => {
        try {
            const complaintId = req.params.id;
            const complaint = await Complaint.findById(complaintId);
            
            if (!complaint) {
                return res.status(404).json({ message: "Complaint not found" });
            }
    
            // Toggle the status between Completed and Pending
            const newStatus = complaint.type === 'Completed' ? 'Pending' : 'Completed';
            
            const updatedComplaint = await Complaint.findByIdAndUpdate(complaintId, { type: newStatus }, { new: true });
    
            res.status(200).json(updatedComplaint);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    },
    deleteComplaint: async(req, res) =>{
        try{
            const complaintId = req.params.id;
            const deletedComplaint = await Complaint.findByIdAndDelete(complaintId);

            if (!deletedComplaint) {
              return res.status(404).json({ error: 'Complaint not found' });
            }
      
            res.status(200).json({ message: 'Complaint deleted successfully' });
        }catch(error){
            res.status(400).json({ error: error.message });
        }
    },
    saveComplaint: async(req, res)=>{
        try {
            console.log(req.body.name)
            const newComplaint = new Complaint({
                name: req.body.name,
                email: req.body.email,
                phone: req.body.phone,
                issue: req.body.issue,
                description: req.body.description,
                type: req.body.type,
                location_ward: req.body.location_ward,
                location_address: req.body.location_address,
                duration_of_the_issue: req.body.duration,
                impact: req.body.priority,
                // status: 'open',
            });
            const savedComplaint = await newComplaint.save();
        
            res.status(201).json(savedComplaint);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    
};

module.exports = AdminController;
