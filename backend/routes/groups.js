import express from 'express';
import Group from '../models/Group.js';
import User from '../models/User.js';

const router = express.Router();

// Get all groups
router.get('/', async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        // If search parameter is provided, filter by subject
        if (search) {
            query.subject = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        const groups = await Group.find(query)
            .populate('createBy', 'username firstname lastname')
            .populate('members', 'username firstname lastname')
            .sort({ createdAt: -1 });

        res.json(groups);
    } catch (error) {
        console.error('Get groups error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single group
router.get('/:id', async (req, res) => {
    try {
        const group = await Group.findById(req.params.id)
            .populate('createBy', 'username firstname lastname email')
            .populate('members', 'username firstname lastname email');

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        res.json(group);
    } catch (error) {
        console.error('Get group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create new group
router.post('/', async (req, res) => {
    try {
        const { subject, description, groupType } = req.body;

        const group = new Group({
            subject,
            description,
            createBy: req.user._id,
            members: [req.user._id],
            groupType: groupType || 'public',
        });

        await group.save();

        // Add group to user's joined groups
        await User.findByIdAndUpdate(req.user._id, {
            $push: { joinedGroups: group._id }
        });

        // Populate the created group
        const populatedGroup = await Group.findById(group._id)
            .populate('createBy', 'username firstname lastname')
            .populate('members', 'username firstname lastname');

        res.status(201).json({
            message: 'Group created successfully',
            group: populatedGroup,
        });
    } catch (error) {
        console.error('Create group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Join group
router.post('/:id/join', async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        // Check if user is already a member
        if (group.members.includes(req.user._id)) {
            return res.status(400).json({ message: 'You are already a member of this group' });
        }

        // Add user to group members
        group.members.push(req.user._id);
        await group.save();

        // Add group to user's joined groups
        await User.findByIdAndUpdate(req.user._id, {
            $push: { joinedGroups: group._id }
        });

        const updatedGroup = await Group.findById(group._id)
            .populate('createBy', 'username firstname lastname')
            .populate('members', 'username firstname lastname');

        res.json({
            message: 'Successfully joined the group',
            group: updatedGroup,
        });
    } catch (error) {
        console.error('Join group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Leave group
router.post('/:id/leave', async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        // Check if user is a member
        if (!group.members.includes(req.user._id)) {
            return res.status(400).json({ message: 'You are not a member of this group' });
        }

        // Check if user is the creator
        if (group.createBy.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'Group creator cannot leave the group' });
        }

        // Remove user from group members
        group.members = group.members.filter(
            memberId => memberId.toString() !== req.user._id.toString()
        );
        await group.save();

        // Remove group from user's joined groups
        await User.findByIdAndUpdate(req.user._id, {
            $pull: { joinedGroups: group._id }
        });

        const updatedGroup = await Group.findById(group._id)
            .populate('createBy', 'username firstname lastname')
            .populate('members', 'username firstname lastname');

        res.json({
            message: 'Successfully left the group',
            group: updatedGroup,
        });
    } catch (error) {
        console.error('Leave group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's groups
router.get('/user/my-groups', async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate({
            path: 'joinedGroups',
            populate: {
                path: 'createBy members',
                select: 'username firstname lastname'
            }
        });

        res.json(user.joinedGroups);
    } catch (error) {
        console.error('Get user groups error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update group
router.put('/:id', async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        // Check if user is the creator
        if (group.createBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Only group creator can update the group' });
        }

        const { subject, description, groupType } = req.body;

        if (subject) group.subject = subject;
        if (description) group.description = description;
        if (groupType) group.groupType = groupType;

        await group.save();

        const updatedGroup = await Group.findById(group._id)
            .populate('createBy', 'username firstname lastname')
            .populate('members', 'username firstname lastname');

        res.json({
            message: 'Group updated successfully',
            group: updatedGroup,
        });
    } catch (error) {
        console.error('Update group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete group
router.delete('/:id', async (req, res) => {
    try {
        const group = await Group.findById(req.params.id);

        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }

        // Check if user is the creator
        if (group.createBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Only group creator can delete the group' });
        }

        // Remove group from all members' joined groups
        await User.updateMany(
            { joinedGroups: group._id },
            { $pull: { joinedGroups: group._id } }
        );

        await Group.findByIdAndDelete(req.params.id);

        res.json({ message: 'Group deleted successfully' });
    } catch (error) {
        console.error('Delete group error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
