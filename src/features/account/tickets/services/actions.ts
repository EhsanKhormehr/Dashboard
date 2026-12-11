"use server";

import { prisma } from "@/lib/prisma";
import { executeAction } from "@/lib/executeAction";
import { requireUser } from "@/features/auth/utils/requireUser";
import { ticketSchema, type TicketFormValues } from "../types/schema";
import { detailsTicketSchema } from "@/features/shared/tickets/types/schema";
import {
  Prisma,
  TicketCategory,
  TicketStatus,
} from "../../../../../generated/prisma/client";

type ReplyTicketInput = {
  message: string;
  ticketId: string;
};

type GetTicketsParams = {
  search?: string;
  status?: TicketStatus | "DEFAULT";
  category?: TicketCategory | "DEFAULT";
  perPage?: string;
  page?: string;
};

const allowedPageSizes = [12, 24, 48];

export const createTicket = async (data: TicketFormValues) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedData = ticketSchema.parse(data);

      return prisma.ticket.create({
        data: {
          subject: validatedData.subject,
          category: validatedData.category,
          userId: currentUser.id,
          messages: {
            create: {
              message: validatedData.message,
              userId: currentUser.id,
              isAdmin: false,
            },
          },
        },
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
          },
        },
      });
    },
  });
};

export const getTickets = async (params: GetTicketsParams = {}) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const parsedPerPage = Number.parseInt(params.perPage ?? "12", 10);
      const perPage = allowedPageSizes.includes(parsedPerPage)
        ? parsedPerPage
        : 12;
      const requestedPage = Math.max(
        1,
        Number.parseInt(params.page ?? "1", 10) || 1,
      );
      const search = params.search?.trim().slice(0, 100);

      const where: Prisma.TicketWhereInput = {
        userId: currentUser.id,
      };

      if (
        params.category &&
        params.category !== "DEFAULT" &&
        Object.values(TicketCategory).includes(params.category as TicketCategory)
      ) {
        where.category = params.category as TicketCategory;
      }

      if (search) {
        where.subject = { contains: search, mode: "insensitive" };
      }

      if (
        params.status &&
        params.status !== "DEFAULT" &&
        Object.values(TicketStatus).includes(params.status as TicketStatus)
      ) {
        where.status = params.status as TicketStatus;
      }

      const totalCount = await prisma.ticket.count({ where });
      const totalPages = Math.ceil(totalCount / perPage);
      const page = totalPages > 0 ? Math.min(requestedPage, totalPages) : 1;

      const tickets = await prisma.ticket.findMany({
        where,
        orderBy: { updatedAt: "desc" },
        skip: (page - 1) * perPage,
        take: perPage,
      });

      return {
        tickets,
        totalCount,
        page,
        perPage,
        totalPages,
      };
    },
  });
};

export const getTicketById = async (id: string) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();

      return prisma.ticket.findFirst({
        where: {
          id,
          userId: currentUser.id,
        },
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
          },
        },
      });
    },
  });
};

export const replyTicket = async ({ message, ticketId }: ReplyTicketInput) => {
  return executeAction({
    actionFn: async () => {
      const currentUser = await requireUser();
      const validatedMessage = detailsTicketSchema.parse({ message }).message;

      const ticket = await prisma.ticket.findFirst({
        where: {
          id: ticketId,
          userId: currentUser.id,
        },
        select: {
          id: true,
          status: true,
        },
      });

      if (!ticket) {
        throw new Error("Ticket not found!");
      }

      if (ticket.status === "CLOSED") {
        throw new Error("This ticket is closed!");
      }

      const [newTicketMessage] = await prisma.$transaction([
        prisma.ticketMessage.create({
          data: {
            message: validatedMessage,
            ticketId: ticket.id,
            userId: currentUser.id,
            isAdmin: false,
          },
        }),
        prisma.ticket.update({
          where: {
            id: ticket.id,
          },
          data: {
            status: "PENDING",
          },
        }),
      ]);

      return newTicketMessage;
    },
  });
};
