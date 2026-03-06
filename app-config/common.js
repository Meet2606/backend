import userModel from '../models/tbl_users.js';

const common = {
    // function for check user exist
    async checkUserExist(req) {
        try {
            const user = await userModel.findOne({$and: [{email: req.email}, {login_type: 'S'}, {is_delete: '0'}]});

            if (user != null) {
                return true;
            }

            return false;
        } catch (error) {
            return error;
        }
    },

    // function for generate random otp for user
    async generateRandomOtp() {
        return Math.floor(1000 + Math.random() * 9000);
    },

};

export default common;
