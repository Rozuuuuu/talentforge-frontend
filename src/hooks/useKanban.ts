import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchKanbanBoard, updateCandidateStatus } from '../api/kanban';

export const useKanban = () => {
    const queryClient = useQueryClient();

    const { data: columns, isLoading, error } = useQuery({
        queryKey: ['kanban'],
        queryFn: fetchKanbanBoard,
        staleTime: 1000 * 60 * 5,
    });

    const updateStatusMutation = useMutation({
        mutationFn: ({ candidateId, status }: { candidateId: number; status: string }) =>
            updateCandidateStatus(candidateId, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['kanban'] });
        },
    });

    const moveCandidate = (candidateId: number, newStatus: string) => {
        updateStatusMutation.mutate({ candidateId, status: newStatus });
    };

    return {
        columns,
        isLoading,
        error,
        moveCandidate,
        isUpdating: updateStatusMutation.isPending,
    };
};