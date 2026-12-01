import React from "react";
import useRightSidebar from "context/RightSidebarContext";
import useMessage from "context/MessageContext";
import Player from "./Player";
import { BiMessageDetail, BiX } from "react-icons/bi";
import QueueList from "./QueueList";

const MusicSettings = () => {
  const { rightSidebar, setRightSidebar } = useRightSidebar();
  const { hasUnreadMessages } = useMessage();

  return (
    <div
      className={`${
        rightSidebar === "player" ? "" : "hidden"
      } w-full sm:border-l sm:border-neutral-700 sm:w-[37%] sm:min-w-[200px] sm:max-w-sm 
        flex flex-col`}
    >
      <div className="p-5">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold">Music Playback</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRightSidebar("")}
              className="relative sm:hidden"
              aria-label="Back to chat"
            >
              <BiMessageDetail className="text-2xl" />
              {hasUnreadMessages && (
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full" />
              )}
            </button>
            <button type="button" onClick={() => setRightSidebar("")}>
              <BiX className="text-3xl" />
            </button>
          </div>
        </div>
      </div>
      <Player />
      {rightSidebar === "player" && <QueueList />}
    </div>
  );
};

export default MusicSettings;
