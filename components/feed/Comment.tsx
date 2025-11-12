
import React from 'react';
import type { Comment as CommentType } from '../../types';
import Avatar from '../ui/Avatar';

interface CommentProps {
    comment: CommentType;
}

const Comment: React.FC<CommentProps> = ({ comment }) => {
    return (
        <div className="flex gap-3 pt-4">
            <Avatar src={comment.user.avatarUrl} alt={comment.user.name} size="sm" />
            <div className="flex-1">
                <div className="bg-secondary rounded-lg px-4 py-2 border border-border-color">
                    <div className="flex items-baseline gap-2">
                        <p className="font-bold text-text-primary">{comment.user.name}</p>
                        <p className="text-sm text-text-secondary">@{comment.user.username}</p>
                        <span className="text-sm text-text-secondary">·</span>
                        <p className="text-sm text-text-secondary">{comment.timestamp}</p>
                    </div>
                    <p className="text-text-primary mt-1">{comment.text}</p>
                </div>
            </div>
        </div>
    );
}

export default Comment;
