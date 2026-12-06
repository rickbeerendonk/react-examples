/*! European Union Public License version 1.2 !*/
/*! Copyright © 2025 Rick Beerendonk          !*/

import { startTransition, useOptimistic, useState } from 'react';

import { saveCommentToServer, type Comment } from './utils/index.ts';

interface CommentsProps {
  initialComments: Comment[];
}

// Client-side optimistic UI state (includes pending status)
interface OptimisticComment extends Comment {
  sending?: boolean;
}

export default function Comments({ initialComments }: CommentsProps) {
  // 1. Confirmed: the comments the server has saved
  const [comments, setComments] = useState<Comment[]>(initialComments);

  // 2. Optimistic: the confirmed comments plus the ones still being saved
  const [optimisticComments, addOptimisticComment] = useOptimistic<
    Comment[],
    string
  >(comments, (state, newComment: string): OptimisticComment[] => [
    ...state,
    { text: newComment, sending: true }
  ]);

  // A function passed to the action prop of a form is an Action:
  // React calls it inside a transition and passes the FormData of the form.
  async function handleSubmit(formData: FormData) {
    const newComment = formData.get('comment') as string;

    // 3. Show the comment now, for as long as this Action runs
    addOptimisticComment(newComment);

    try {
      // 4. The server needs 2 seconds
      const savedComment = await saveCommentToServer(newComment);

      // 5. Saved: add the comment of the server to the confirmed comments
      startTransition(() => {
        setComments(prev => [...prev, savedComment]);
      });
    } catch {
      // 6. Failed: only tell the user, React drops the optimistic comment
      alert('Failed to save comment');
    } finally {
      // Uncommented to show when addOptimisticComment
      // does the internal rollback
      //console.log('Before delay in finally');
      //await delay(3000);
      //console.log('Finished delay in finally');
    }
  }

  return (
    <form action={handleSubmit}>
      <input name="comment" placeholder="Write a comment..." />
      <button type="submit">Send</button>
      <ul>
        {/* 7. Render the optimistic list, not the confirmed one */}
        {optimisticComments.map((comment: OptimisticComment, i) => (
          // 8. sending is set only on a comment that is not confirmed yet
          <li key={i} style={{ opacity: comment.sending ? 0.5 : 1 }}>
            {comment.text}
          </li>
        ))}
      </ul>
    </form>
  );
}
