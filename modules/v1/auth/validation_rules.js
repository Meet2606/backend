const checkValidatorRules = {
    login: {
        // login_type: 'required|in:S,F,G,A',
        // social_id: 'required_if:login_type,F,G,A',
        // name: '',
        // email: 'required_if:login_type,S',
        // profile_image: '',
        email : 'required|email',
        password : 'required',
    },
    updateProfile: {
        name: '',
        profile_image: '',
    },
};

export default checkValidatorRules;
