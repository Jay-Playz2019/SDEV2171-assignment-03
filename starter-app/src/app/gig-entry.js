import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChoiceChips, FormField } from '../components/FormFields';
import { colors, screenStyles } from '../lib/theme';
import { todayDate, validateGig } from '../lib/validation';

// A form for recording one gig.
//
// Stage 5: this is the finished Assignment 2 screen. It validates the form and keeps the gig
// in local state. Change handleSubmit so a valid gig is sent to the backend with addGig() from
// useGigs(), and show the result.

const CATEGORIES = ['Food Delivery', 'Rideshare', 'Personal Shopper', 'Pet Care', 'Tutoring', 'Freelance Design'];
const RATINGS = [1, 2, 3, 4, 5];

export default function GigEntryScreen() {
  // The form's draft values. Text fields hold exactly what was typed.
  const [date, setDate] = useState(todayDate());
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [rating, setRating] = useState('');
  const [notes, setNotes] = useState('');

  // One message per invalid field, e.g. { title: 'Enter a title.' }. Empty when nothing is wrong.
  const [errors, setErrors] = useState({});

  // The last gig that was submitted successfully, or null.
  const [savedGig, setSavedGig] = useState(null);

  function handleSubmit() {
    const nextErrors = validateGig({ date, title, category, value, rating, notes });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSavedGig({
      date: date.trim(),
      title: title.trim(),
      category,
      value: Number(value),
      rating: Number(rating),
      notes: notes.trim(),
    });

    setDate(todayDate());
    setTitle('');
    setCategory('');
    setValue('');
    setRating('');
    setNotes('');
  }

  return (
    <ScrollView
      style={screenStyles.screen}
      contentContainerStyle={screenStyles.content}
      keyboardShouldPersistTaps="handled"
    >
      {savedGig !== null && (
        <View style={styles.confirmation}>
          <Text style={styles.confirmationTitle}>Gig saved</Text>
          <Text style={screenStyles.body}>
            {savedGig.title}, ${savedGig.value.toFixed(2)}
          </Text>
        </View>
      )}

      <FormField
        label="Date"
        value={date}
        onChangeText={setDate}
        placeholder="YYYY-MM-DD"
        error={errors.date}
      />
      <FormField
        label="Title"
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Downtown lunch delivery"
        error={errors.title}
      />
      <ChoiceChips
        label="Category"
        options={CATEGORIES}
        value={category}
        onChange={setCategory}
        error={errors.category}
      />
      <FormField
        label="Earnings ($)"
        value={value}
        onChangeText={setValue}
        placeholder="e.g. 24.50"
        keyboardType="decimal-pad"
        error={errors.value}
      />
      <ChoiceChips label="Rating" options={RATINGS} value={rating} onChange={setRating} error={errors.rating} />
      <FormField
        label="Notes (optional)"
        value={notes}
        onChangeText={setNotes}
        placeholder="Anything worth remembering"
        multiline
      />

      <Pressable style={screenStyles.button} onPress={handleSubmit}>
        <Text style={screenStyles.buttonLabel}>Save gig</Text>
      </Pressable>
    </ScrollView>
  );
}

// Includes styles Stage 5 can use: errorBox and errorText for a failed save, and
// buttonDisabled for the Save button while a request is running.
const styles = StyleSheet.create({
  errorBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: colors.errorBorder,
    borderRadius: 12,
    backgroundColor: colors.errorBackground,
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  confirmation: {
    gap: 4,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.successBorder,
    borderRadius: 16,
    backgroundColor: colors.successBackground,
  },
  confirmationTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.success,
  },
});
