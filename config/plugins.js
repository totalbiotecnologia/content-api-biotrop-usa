module.exports = ({ env }) => ({
  email: {
    config: {
      provider: 'sendmail',
      settings: {
        defaultFrom: 'forms@biotrop.com',
        defaultReplyTo: 'forms@biotrop.com',
      },
    },
  },
});
