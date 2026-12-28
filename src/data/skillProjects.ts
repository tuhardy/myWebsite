// Skill 与项目的关联独立维护。新增项目时只追加记录，不修改 Skill 的全局分类或版本。
export type SkillProjectRelationKind = 'used' | 'derived' | 'updated' | 'reused';

export interface SkillProjectRelation {
  skill: string;
  project: string;
  relation: SkillProjectRelationKind;
}

export const skillProjectRelations: SkillProjectRelation[] = [
  { skill: 'narrative-mv', project: 'laoshan-code-mv', relation: 'used' },
  { skill: 'lyric-action-mv', project: 'laoshan-code-mv', relation: 'derived' },
];

export const relationLabels: Record<SkillProjectRelationKind, string> = {
  used: '制作过程中使用',
  derived: '项目完成后沉淀',
  updated: '项目迭代中修订',
  reused: '后续项目复用',
};

export const getRelationsForSkill = (skillId: string) =>
  skillProjectRelations.filter((relation) => relation.skill === skillId);

export const getRelationsForProject = (projectId: string) =>
  skillProjectRelations.filter((relation) => relation.project === projectId);
