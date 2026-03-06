import mongoose, {Schema} from 'mongoose';
import moment from 'moment';

const userDeviceInfoSchema = mongoose.Schema({
    user_id: {
        type: Schema.Types.ObjectId,
        reference: 'users',
        default: null,
    },
    token: {
        type: String,
        default: '',
    },
    device_name: {
        type: String,
        default: '',
    },
    device_type: {
        type: String,
        description: 'A => Android, I => Iphone',
        default: '',
        enum: ['', 'A', 'I'],
    },
    device_token: {
        type: String,
        default: '',
    },
    os_version: {
        type: String,
        default: '',
    },
    ip: {
        type: String,
        default: '',
    },
    uuid: {
        type: String,
        default: '',
    },
    app_version: {
        type: String,
        default: '',
    },
    model_name: {
        type: String,
        default: '',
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

const userDeviceInfoModel = mongoose.model('tbl_user_deviceinfos', userDeviceInfoSchema);
export default userDeviceInfoModel;
