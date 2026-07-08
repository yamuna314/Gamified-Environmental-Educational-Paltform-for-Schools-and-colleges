package com.ecoquest.service;

import com.ecoquest.entity.Notification;
import java.util.List;

public interface NotificationService {
    Notification createNotification(Long userId, String title, String message, String type);
    List<Notification> getUserNotifications(Long userId);
    long getUnreadCount(Long userId);
    Notification markAsRead(Long notificationId, Long userId);
    void markAllAsRead(Long userId);
}
