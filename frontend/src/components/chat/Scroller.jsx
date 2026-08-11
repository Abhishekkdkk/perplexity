import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import Message from "@/components/chat/Message";
const Scroller = () => {
  const messages = [
    {
      id: 1,
      role: "user",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
    {
      id: 1,
      role: "ai",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
    {
      id: 1,
      role: "user",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
    {
      id: 1,
      role: "ai",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
    {
      id: 1,
      role: "user",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
    {
      id: 1,
      role: "ai",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores quas voluptatum quo debitis consectetur non cum aspernatur quibusdam quam animi, sed sapiente ipsa harum dolorum numquam corrupti iure dolorem repellat assumenda libero modi velit voluptatibus. Sint laborum, fugit odit quis rerum quidem quisquam officia rem architecto excepturi error deleniti quam exercitationem impedit earum! Tempore omnis rerum sint voluptate. Illum sint aut animi pariatur veritatis deserunt quisquam, minus omnis voluptatem eligendi nisi perferendis delectus eos tempore quas velit sunt ratione alias id dolorum. Nostrum error nihil accusantium laboriosam alias dolore earum exercitationem qui illo, blanditiis, sunt repellendus magni unde aliquid perferendis.",
    },
  ];
  return (
    <MessageScrollerProvider autoScroll>
      <MessageScroller className="h-full w-full">
        <MessageScrollerViewport className="h-full w-full">
          <MessageScrollerContent>
            {messages.map((message) => (
              <MessageScrollerItem
                key={message.id}
                messageId={message.id}
                scrollAnchor={message.role === "user"}
              >
                <Message message={message} />
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  );
};
export default Scroller;
