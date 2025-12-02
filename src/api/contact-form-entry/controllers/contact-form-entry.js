'use strict';

/**
 * contact-form-entry controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::contact-form-entry.contact-form-entry', ({ strapi }) => ({
  async create(ctx) {
    try {
      // Send email with details of form submission
      let body = ''
      const data = ctx.request?.body?.data || {}
      for (const key in ctx.request?.body?.data) {
        body = `${body}${data[key]}\n`
      }
      strapi.plugins['email'].services.email.send({
        to: 'cleverson.mickosz@biotrop.com.br',
        from: 'forms@biotrop.com', //e.g. single sender verification in SendGrid
        cc: 'jennifer.brockmeier@biotrop.com, matheus.gueratto@biotrop.com',
        replyTo: 'noreply@biotrop.com',
        subject: 'There is a new form submission to biotrop.com',
        text: body,
      })
    } catch (error) {
      console.error('Error sending email:', error);
    }

    const response = await super.create(ctx);

    return response;
  }
}));
