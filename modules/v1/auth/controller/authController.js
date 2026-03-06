import authModule from '../module/authModule.js';
import middleware from '../../../../middleware/headerValidator.js';
import validationRules from '../validation_rules.js';
import CODES from '../../../../app-config/status_code.js';

const auth = {

    async login(req, res) {
        let request = req.body;
        const valid = middleware.checkValidationRules(request, validationRules.login);

        if (valid.status) {
            return authModule.login(request, res);
        } else {
            return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
        }
    },

    // getUserDetails for user
    async getUserDetails(req, res) {
        // middleware.decryption(req.body, function (request) {
            let request = req.body;
            request.user_id = req.user_id;
            const valid = middleware.checkValidationRules(request);

            if (valid.status) {
                return authModule.getUserDetails(request, res);
            } else {
                return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
            }
        // });
    },

};

export default auth;
