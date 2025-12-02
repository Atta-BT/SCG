// components/sections/DateSettingSection.js
import React from 'react';
import DateTimePicker from '../common/DateTimePicker'; // path ตามจริง
import FormCard from '../common/FormCard';

const DateSettingSection = ({ endDate, setEndDate }) => {
  return (
    <FormCard title="กำหนดระยะเวลา">
      <DateTimePicker
        label="วัน-เวลา สิ้นสุดการเสนอราคา"
        value={endDate}
        onChange={setEndDate}
        minDate={new Date()}
      />
    </FormCard>
  );
};

export default DateSettingSection;