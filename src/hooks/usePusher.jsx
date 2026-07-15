import { useEffect, useRef, useState, useCallback } from "react";
import Pusher from "pusher-js";

// Singleton Pusher instance to avoid multiple connections
let pusherInstance = null;

const getPusherInstance = () => {
  if (!pusherInstance) {
    pusherInstance = new Pusher(import.meta.env.VITE_PUSHER_KEY, {
      cluster: import.meta.env.VITE_PUSHER_CLUSTER,
    });
  }
  return pusherInstance;
};

/**
 * Custom hook for managing Pusher channel subscriptions
 * @param {string} channelName - The name of the channel to subscribe to
 * @param {string} eventName - The name of the event to listen for
 * @param {function} onDataReceived - Optional callback function to handle incoming data
 * @returns {object} - { data, subscribe, unsubscribe, clearData }
 */
export const usePusher = (
  channelName = null,
  eventName = null,
  onDataReceived = null,
) => {
  const [data, setData] = useState(null);
  const channelRef = useRef(null);
  const pusherRef = useRef(null);

  // Initialize Pusher instance
  useEffect(() => {
    pusherRef.current = getPusherInstance();
  }, []);

  // Subscribe to a channel
  const subscribe = useCallback(
    (customChannelName, customEventName, callback) => {
      const channel = customChannelName || channelName;
      const event = customEventName || eventName;

      if (!channel || !event) {
        console.error("Channel name and event name are required");
        return;
      }

      if (!pusherRef.current) {
        console.error("Pusher instance not initialized");
        return;
      }

      // Unsubscribe from previous channel if exists
      if (channelRef.current) {
        pusherRef.current.unsubscribe(channelRef.current.name);
      }

      // Subscribe to the new channel
      channelRef.current = pusherRef.current.subscribe(channel);

      // Bind to the event
      channelRef.current.bind(event, (eventData) => {
        console.log(
          `Received event '${event}' from channel '${channel}':`,
          eventData,
        );
        setData(eventData);

        // Call the callback if provided
        if (callback) {
          callback(eventData);
        } else if (onDataReceived) {
          onDataReceived(eventData);
        }
      });

      console.log(`Subscribed to channel '${channel}' for event '${event}'`);
    },
    [channelName, eventName, onDataReceived],
  );

  // Unsubscribe from a channel
  const unsubscribe = useCallback(
    (customChannelName) => {
      const channel = customChannelName || channelName;

      if (!channel) {
        console.error("Channel name is required");
        return;
      }

      if (!pusherRef.current) {
        console.error("Pusher instance not initialized");
        return;
      }

      pusherRef.current.unsubscribe(channel);
      channelRef.current = null;
      console.log(`Unsubscribed from channel '${channel}'`);
    },
    [channelName],
  );

  // Clear the data
  const clearData = useCallback(() => {
    setData(null);
  }, []);

  // Auto-subscribe if channel and event are provided
  useEffect(() => {
    if (channelName && eventName) {
      subscribe();
    }

    // Cleanup on unmount
    return () => {
      if (channelRef.current && channelName) {
        unsubscribe();
      }
    };
  }, [channelName, eventName, subscribe, unsubscribe]);

  return {
    data,
    subscribe,
    unsubscribe,
    clearData,
  };
};
