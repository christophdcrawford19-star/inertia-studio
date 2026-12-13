
import useLocalStore from './useLocalStore'
import * as service from '../lib/equipmentService'

export default function useEquipment() {
  const goals = useLocalStore(service.getGoals)

  return {
    goals,
    addGoal: service.createGoal,
    editGoal: service.updateGoal,
    removeGoal: service.deleteGoal,
    addContribution: service.addContribution,
    removeContribution: service.removeContribution,
    purchaseGoal: service.purchaseGoal,
    reopenGoal: service.reopenGoal,
  }
}
