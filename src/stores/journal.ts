import { defineStore } from 'pinia';
import { ref } from 'vue';

// 定义情绪雕塑的参数接口
export interface SculptureParams {
  shape: 'sphere' | 'helix' | 'torus' | 'custom'; // 形状
  color: string; // 主色调
  movement: 'static' | 'pulsing' | 'swirling'; // 动态效果
  complexity: number; // 复杂度 (0-1)
}

// 定义日记条目接口
export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  sculpture: SculptureParams;
}

export const useJournalStore = defineStore('journal', () => {
  // 当前正在编辑的日记文本
  const currentText = ref('');
  
  // 历史日记条目列表
  const entries = ref<JournalEntry[]>([]);
  
  // 当前选中的、在3D场景中聚焦的日记条目ID
  const selectedEntryId = ref<string | null>(null);

  // 添加一个新的日记条目
  function addEntry(text: string, sculpture: SculptureParams) {
    const newEntry: JournalEntry = {
      id: `entry_${Date.now()}`,
      date: new Date().toISOString(),
      text,
      sculpture,
    };
    entries.value.unshift(newEntry); // 添加到列表开头
    currentText.value = ''; // 清空输入框
  }

  // 选择一个日记条目进行聚焦
  function selectEntry(id: string | null) {
    selectedEntryId.value = id;
  }

  return {
    currentText,
    entries,
    selectedEntryId,
    addEntry,
    selectEntry,
  };
});
