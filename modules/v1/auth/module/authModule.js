import localizify from 'localizify';
import jwt from 'jsonwebtoken';
import CODES from '../../../../app-config/status_code.js';
import common from '../../../../app-config/common.js';
import middleware from '../../../../middleware/headerValidator.js';
import userModel from '../../../../models/tbl_users.js';
import con from '../../../../app-config/database.js';

const {default: local} = localizify;
const {t} = localizify;

const authModel = {
    // /**
    //  * Function to login for user
    //  * @param {request} request
    //  * @param {Function} res
    //  */
    // async login(request, res) {
    //     try {
    //         const userDataObj = {
    //             name: request.name ? request.name : '',
    //             profile_image: request.profile_image ? request.profile_image : '',
    //             email: request.email,
    //             login_type: request.login_type,
    //         };

    //         const newUser = new userModel(userDataObj);
    //         await newUser.validate();
    //         const response = await newUser.save();

    //         if (response) {
    //             return middleware.sendApiResponse(
    //                 res,
    //                 CODES.SUCCESS,
    //                 t('rest_keywords_user_signup_success'),
    //                 userData
    //             );
    //         } else {
    //             return middleware.sendApiResponse(res, CODES.ERROR, t('rest_signup_mail_not_sent_error'), null);
    //         }
            
    //     } catch (error) {
    //         return middleware.sendApiResponse(res, CODES.ERROR, error.message, null);
    //     }
    // },

    // /**
    //  * Function to getuserdetails for user
    //  * @param {request} request
    //  * @param {Function} res
    //  */
    // async getUserDetails(request, res) {
    //     try {
    //         const userDetails = await common.getUserData(request.user_id);
    //         if (userDetails) {
    //             return middleware.sendApiResponse(
    //                 res,
    //                 CODES.SUCCESS,
    //                 t('rest_keywords_user_data_successfound'),
    //                 userDetails
    //             );
    //         } else {
    //             return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_user_not_found'), null);
    //         }
    //     } catch (error) {
    //         return middleware.sendApiResponse(res, CODES.ERROR, error.message, null);
    //     }
    // },

    /**
     * Function to login for user
     * @param {request} request
     * @param {Function} res
     */
    async login(request, res) {
        try {

            const isEmailExist = await authModel.checkEmail(request.email);
            
            if (!isEmailExist) {
                return middleware.sendApiResponse(
                    res,
                    CODES.ERROR,
                    t('rest_keywords_email_notvalid_message'),
                    null
                );
            }

            // const password = cryptLib.encrypt(request.password, shakey, process.env.KEY);

            const sql = "SELECT * FROM tbl_users WHERE email = ? AND password = ?";
            const [result] = await con.promise().query(sql, [request.email, request.password]);

            if (result.length === 0) {
                return middleware.sendApiResponse(
                    res,
                    CODES.ERROR,
                    t('rest_keywords_password_notvalid_message'),
                    null
                );
            }

            const userData = result[0];

            const tokenUpdated = await authModel.checkUpdateToken(userData.id);

            if (!tokenUpdated) {
                return middleware.sendApiResponse(
                    res,
                    CODES.ERROR,
                    t('rest_keywords_token_err_message'),
                    null
                );
            }

            const userDetails = await authModel.getUserDetails(userData.id);

            if (!userDetails) {
                return middleware.sendApiResponse(
                    res,
                    CODES.ERROR,
                    t('rest_keywords_error_message'),
                    null
                );
            }

            return middleware.sendApiResponse(
                res,
                CODES.SUCCESS,
                t('rest_keywords_success_message'),
                userDetails
            );

        } catch (error) {
            console.log('error', error)

            return middleware.sendApiResponse(res, CODES.ERROR, error.message, null);
        }
    },
    
    async checkUpdateToken(user_id) {
        try {
            
            const token = jwt.sign({ user_id }, 'shhhhh');
            
            const sql = "UPDATE tbl_users SET token = ? WHERE id = ?";
            const [result] = await con.promise().query(sql, [token, user_id]);
            
            return result.affectedRows > 0;
            
        } catch (error) {
            return false;
        }
    },
    
    async checkEmail(email) {
        try {
            
            const sql = "SELECT * FROM tbl_users WHERE email = ?";
            const [result] = await con.promise().query(sql, [email]);
            
            return result.length > 0;
            
        } catch (error) {
            console.log('error', error)
            return false;
        }
    },

    // getUserdetails function
    async getUserDetails(user_id) {
        var sql = `SELECT * FROM tbl_users WHERE id = ${user_id}`;
        
        try {
            const [result] = await con.promise().query(sql);
            var user_data = result[0];

            if (result.length > 0) {
                return user_data;
            } else {
                return null;
            }

        } catch (err) {
            return null;
        }
    }
};

export default authModel;
