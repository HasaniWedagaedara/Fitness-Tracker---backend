/**
 * activit-log controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::activit-log.activit-log",
  ({ strapi }) => ({
    async create(ctx) {
      const user = ctx.state.user;

      if (!user) return ctx.unauthorized("Login Required");
      const body = ctx.request.body.data;
      body.users_permissions_user = user.id;

      const entry = await strapi.entityService.create(
        "api::activit-log.activit-log",
        {
          data: body,
          populate: ["users_permissions_user"],
        },
      );
      return entry;
    },

    async find(ctx) {
      const user = ctx.state.user;

      const result = await strapi.entityService.findMany(
        "api::activit-log.activit-log",
        {
          filters: { users_permissions_user: user.id },
          populate: ["users_permissions_user"],
        },
      );
      return result;
    },

    async findOne(ctx) {
      const user = ctx.state.user;

      const { id } = ctx.params;

      const result = await strapi.entityService.findMany(
        "api::activit-log.activit-log",
        {
          filters: { id, users_permissions_user: user.id },
          populate: ["users_permissions_user"],
        },
      );
      if (!result.length) return ctx.notFound("Not found or not yours");
      return result[0];
    },
  }),
);
