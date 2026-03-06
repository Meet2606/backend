import mongoose from 'mongoose';
import moment from 'moment';

const userSchema = mongoose.Schema({
    social_id: {
        type: String,
        default: '',
    },
    name: {
        type: String,
        required: '',
    },
    profile_image: {
        type: String,
        default: '',
    },
    email: {
        type: String,
        required: true,
    },
    login_type: {
        type: String,
        description: 'S : Simple, G : Google, F : Facebook, A : Apple',
        required: true,
        enum: ['S', 'G', 'F', 'A'],
    },
    is_online: {
        type: String,
        description: '0 : Offline, 1 : Online',
        default: '1',
        enum: ['0', '1'],
    },
    last_login: {
        type: Date,
        default: () => moment().format('YYYY-MM-DD HH:mm:ss'),
    },
    is_notify: {
        type: String,
        description: '0 : No, 1 : Yes',
        default: '1',
        enum: ['0', '1'],
    },
    is_active: {
        type: String,
        description: '0 : inActive, 1 : Active',
        default: '1',
        enum: ['0', '1'],
    },
    is_delete: {
        type: String,
        description: '0 : Not Deleted, 1 : Delete ',
        default: '0',
        enum: ['0', '1'],
    },
    createdAt: {
        type: Date,
        default: () => moment().format('YYYY-MM-DD HH:mm:ss'),
    },
    updatedAt: {
        type: Date,
        default: () => moment().format('YYYY-MM-DD HH:mm:ss'),
    },
});

const userModel = mongoose.model('tbl_users', userSchema);
export default userModel;
