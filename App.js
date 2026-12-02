
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('');

  const handleSave = () => {
    const content = inputText.trim();

    if (content !== '') {
      setSavedText(content);
    }
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GHI NHỚ NHANH</Text>

      <Text style={styles.label}>Nhập nội dung</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập ghi chú của bạn..."
        value={inputText}
        onChangeText={setInputText}
        multiline
      />

      <View style={styles.buttons}>
        <View style={styles.button}>
          <Button
            title="Lưu"
            onPress={handleSave}
            color="#2563eb"
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Xóa"
            onPress={handleClear}
            color="#dc2626"
          />
        </View>
      </View>

      <View style={styles.result}>
        <Text style={styles.label}>Kết quả</Text>
        <Text style={styles.resultText}>
          {savedText || 'Chưa lưu nội dung'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1e40af',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#94a3b8',
    borderRadius: 10,
    padding: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 20,
  },
  button: {
    flex: 1,
  },
  result: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#dbeafe',
  },
  resultText: {
    fontSize: 17,
    color: '#1e293b',
  },
});

