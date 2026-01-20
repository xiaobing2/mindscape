<template>
  <div class="journal-ui">
    <div class="entry-creator">
      <h2>记录今天的心情</h2>
      <textarea
        v-model="journalStore.currentText"
        placeholder="写下任何你想说的话..."
        rows="5"
      ></textarea>
      <button @click="submitEntry" :disabled="isSubmitting">
        {{ isSubmitting ? '生成中...' : '生成情绪雕塑' }}
      </button>
    </div>

    <div class="history-panel">
      <h3>心境档案</h3>
      <div v-if="journalStore.entries.length === 0" class="no-entries">
        还没有任何记录。
      </div>
      <ul v-else>
        <li
          v-for="entry in journalStore.entries"
          :key="entry.id"
          @click="journalStore.selectEntry(entry.id)"
          :class="{ active: journalStore.selectedEntryId === entry.id }"
        >
          <span class="entry-date">{{ new Date(entry.date).toLocaleDateString() }}</span>
          <p class="entry-text">{{ entry.text.substring(0, 50) }}...</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useJournalStore, type SculptureParams } from '../stores/journal';

const journalStore = useJournalStore();
const isSubmitting = ref(false);

// 模拟AI分析和3D参数生成
const getSculptureFromAI = async (text: string): Promise<SculptureParams> => {
  // 在真实项目中，这里会调用ESA边缘函数
  console.log('向AI发送文本:', text);
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 根据文本内容简单生成不同的参数
  if (text.includes('开心') || text.includes('高兴')) {
    return { shape: 'helix', color: '#f1c40f', movement: 'swirling', complexity: 0.8 };
  } else if (text.includes('难过') || text.includes('伤心')) {
    return { shape: 'sphere', color: '#3498db', movement: 'static', complexity: 0.3 };
  } else if (text.includes('累') || text.includes('压力')) {
    return { shape: 'torus', color: '#95a5a6', movement: 'pulsing', complexity: 0.6 };
  } else {
    return { shape: 'custom', color: '#e74c3c', movement: 'static', complexity: 0.5 };
  }
};

const submitEntry = async () => {
  if (!journalStore.currentText.trim()) return;

  isSubmitting.value = true;
  try {
    const sculptureParams = await getSculptureFromAI(journalStore.currentText);
    journalStore.addEntry(journalStore.currentText, sculptureParams);
  } catch (error) {
    console.error('生成情绪雕塑失败:', error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.journal-ui {
  position: fixed;
  top: 80px;
  left: 20px;
  width: 320px;
  max-height: calc(100vh - 100px);
  background: rgba(10, 10, 20, 0.85);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  z-index: 10;
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.entry-creator h2 {
  margin: 0 0 15px 0;
  font-size: 1.2em;
}

textarea {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #444;
  background: #222;
  color: #fff;
  resize: vertical;
  margin-bottom: 10px;
}

button {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #3498db;
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background: #2980b9;
}

button:disabled {
  background: #555;
  cursor: not-allowed;
}

.history-panel {
  margin-top: 20px;
  flex-grow: 1;
  overflow-y: auto;
}

.history-panel h3 {
  margin: 0 0 10px 0;
  font-size: 1em;
  color: #aaa;
}

.no-entries {
  color: #777;
  font-style: italic;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  padding: 10px;
  border-radius: 6px;
  margin-bottom: 8px;
  background: rgba(255, 255, 255, 0.05);
  cursor: pointer;
  transition: background-color 0.3s;
}

li:hover, li.active {
  background: rgba(255, 255, 255, 0.1);
}

.entry-date {
  font-size: 0.8em;
  color: #aaa;
}

.entry-text {
  margin: 5px 0 0 0;
  font-size: 0.9em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>