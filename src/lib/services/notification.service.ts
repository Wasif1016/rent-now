import { prisma } from '@/lib/prisma'
import { NotificationType } from '@prisma/client'

interface CreateNotificationParams {
  vendorId?: string | null
  adminId?: string | null
  type: NotificationType
  title: string
  message: string
  bookingId?: string | null
  vehicleId?: string | null
  metadata?: any
}

/**
 * Create a new notification
 */
export async function createNotification(params: CreateNotificationParams) {
  return await prisma.notification.create({
    data: {
      vendorId: params.vendorId || null,
      adminId: params.adminId || null,
      type: params.type,
      title: params.title,
      message: params.message,
      bookingId: params.bookingId || null,
      vehicleId: params.vehicleId || null,
      metadata: params.metadata || null,
    },
  })
}

/**
 * Get notifications for a vendor
 */
export async function getVendorNotifications(vendorId: string, limit: number = 20) {
  return await prisma.notification.findMany({
    where: {
      vendorId,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: limit,
  })
}

/**
 * Get notifications for admins
 */
export async function getAdminNotifications(limit: number = 20) {
  return await prisma.notification.findMany({
    where: {
      adminId: 'platform_admin', // Fixed ID or flag for admin notifications
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: limit,
  })
}

/**
 * Mark a notification as read
 */
export async function markAsRead(notificationId: string) {
  return await prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true },
  })
}

/**
 * Get unread count for a vendor
 */
export async function getUnreadCount(vendorId: string) {
  return await prisma.notification.count({
    where: {
      vendorId,
      isRead: false,
    },
  })
}

/**
 * Get unread count for admins
 */
export async function getAdminUnreadCount() {
  return await prisma.notification.count({
    where: {
      adminId: 'platform_admin',
      isRead: false,
    },
  })
}
