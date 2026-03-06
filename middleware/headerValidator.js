import localizify from 'localizify';
import Validator from 'Validator';
import jwt from 'jsonwebtoken';
import GLOBALS from '../app-config/constants.js';
import CODES from '../app-config/status_code.js';
import con from '../app-config/database.js';

import en from '../languages/en.js';
import es from '../languages/es.js';

import userDeviceInfoModel from '../models/tbl_user_deviceinfos.js';

const {default: local} = localizify;
const {t} = localizify;


// method that not require token
const bypassMethod = ['login'];

/**
 * Function to validate header api key
 * @param {Req} req
 * @param {Res} res
 * @param {Function} callback
 */
const validateHeaderApiKey = (req, res, callback) => {
    try {
        const apiKey =
            req.headers['api-key'] !== undefined && req.headers['api-key'] !== '' ? req.headers['api-key'] : '';

        if (apiKey != undefined && apiKey !== '') {
            if (apiKey === GLOBALS.API_KEY) {
                callback();
            } else {
                sendResponse(
                    req,
                    res,
                    CODES.UNAUTHORIZED,
                    CODES.UNAUTHORIZED,
                    {keyword: t('rest_keywords_invalid_api_key'), components: {}},
                    null
                );
            }
        } else {
            sendResponse(
                req,
                res,
                CODES.UNAUTHORIZED,
                CODES.UNAUTHORIZED,
                {keyword: t('rest_keywords_apikey_not_found'), components: {}},
                null
            );
        }
    } catch (error) {
        console.log(error.message);
        sendResponse(req, res, CODES.UNAUTHORIZED, CODES.UNAUTHORIZED, {keyword: error.message, components: {}}, null);
    }
};

/**
 * Function to extract header language
 * @param {Req} req
 * @param {Res} res
 * @param {Function} callback
 */
const extractHeaderLanguage = (req, res, callback) => {
    const language =
        req.headers['accept-language'] != undefined && req.headers['accept-language'] != ''
            ? req.headers['accept-language']
            : 'en';
    req.language = language;
    if (language == 'en') {
        req.language = en;
        local.add(language, en).setLocale('en');
    } else if (language == 'es') {
        req.language = es;
        local.add(language, es).setLocale('es');
    }

    // is_admin = req.headers['is_admin'] != undefined && req.headers['is_admin'] != '' ? req.headers['is_admin'] : '0';

    callback();
};

/**
 * Function to validate header token
 * @param {Req} req
 * @param {Res} res
 * @param {Function} callback
 */
const validateHeaderToken = async (req, res, callback) => {
    try {
        const headerToken = req.headers.token !== undefined && req.headers.token !== '' ? req.headers.token : '';
        const pathData = req.path.split('/');
        if (bypassMethod.indexOf(pathData[4]) === -1) {
            if (headerToken !== '') {
                jwt.verify(decrypt_headertoken, 'shhhhh',(err,response)=>{
                    if(!err){
                        req.user_id = response.user_id;
                        callback();
                    }
                    else {
                        sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_tokeninvalid'), null);
                    }
                });
                // var sql = "SELECT * FROM tbl_user WHERE token = ?";
                // con.query(sql,[decrypt_headertoken],function(err,result){
                //     console.log('result', result)
                //     if(!err && result.length > 0){
                //         req.user_id = result[0].id;
                //         callback();
                //     }
                //     else {
                //         middleware.sendResponse(req,res,"0",{keyword : 'rest_keywords_token_notvalid_message', content : {}},null)            
                //     }
                // });

                // const token = decData(headerToken);
                
                // const userDetails = await userDeviceInfoModel.findOne({token: token});

                // if (userDetails !== null && userDetails !== undefined) {
                //     req.user_id = userDetails.user_id;
                //     req.token = token;
                //     callback();
                // } else {
                //     sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_tokeninvalid'), null);
                // }
            } else {
                sendApiResponse(res, CODES.UNAUTHORIZED, t('rest_keywords_token_not_found'), null);
            }
        } else {
            callback();
        }
    } catch (error) {
        console.log(error.message);
        sendApiResponse(res, CODES.UNAUTHORIZED, error.message, null);
    }
};

/**
 * Function to check validation rules
 * @param {request} request
 * @param {rules} rules
 */
const checkValidationRules = (request, rules) => {
    try {
        const v = Validator.make(request, rules);
        const validator = {
            status: true,
        };
        if (v.fails()) {
            const ValidatorErrors = v.getErrors();
            validator.status = false;
            for (const key in ValidatorErrors) {
                validator.error = ValidatorErrors[key][0];
                break;
            }
        }
        return validator;
    } catch (error) {
        console.log(error.message);
    }
    return false;
};

/**
 * Function to send response
 * @param {req} req
 * @param {res} res
 * @param {statuscode} statuscode
 * @param {responsecode} responsecode
 * @param {responsemessage} responsemessage
 * @param {response_data} response_data
 */
const sendResponse = (req, res, statuscode, responsecode, responsemessage, response_data) => {
    getMessage(req.lang, responsemessage.keyword, responsemessage.components, function (formedmsg) {
        if (response_data != null) {
            response_data = {code: responsecode, message: formedmsg, data: response_data};
            res.status(statuscode);
            res.json(response_data);
        } else {
            response_data = {code: responsecode, message: formedmsg};
            res.status(statuscode);
            res.json(response_data);
        }
    });
};
/**
 * Function to send response
 * @param {req} req
 * @param {res} res
 * @param {statuscode} statuscode
 * @param {responsecode} responsecode
 * @param {responsemessage} responsemessage
 * @param {response_data} response_data
 */
const sendApiResponse = (res, resCode, msgKey, resData) => {
    const responsejson = {
        code: resCode,
        message: msgKey,
    };
    if (resData != null) {
        responsejson.data = resData;
    }

    res.status(resCode);
    res.json(responsejson);
};

/**
 * Function to get message
 * @param {requestLanguage} requestLanguage
 * @param {keywords} keywords
 * @param {components} components
 * @param {Function} callback
 */
const getMessage = (requestLanguage, keywords, components, callback) => {
    local.add('en', en).setLocale('en');
    const returnmessage = t(keywords, components);
    callback(returnmessage);
};

export default {
    validateHeaderApiKey,
    extractHeaderLanguage,
    validateHeaderToken,
    checkValidationRules,
    sendResponse,
    getMessage,
    sendApiResponse,
};
