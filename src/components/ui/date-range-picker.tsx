import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';
import { FiCalendar } from 'react-icons/fi';
import { Button } from './button';
import { parseISO } from 'date-fns/parseISO';

interface DateRange {
  startDate: string;
  endDate: string;
}

interface DateRangePickerProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
}

export default function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [showInputs, setShowInputs] = useState(false);
  const [localDates, setLocalDates] = useState<DateRange>({
    startDate: '',
    endDate: '',
  });

  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!value.startDate || !value.endDate) {
      const now = new Date();
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
      const defaultDates = {
        startDate: startOfDay.toISOString(),
        endDate: now.toISOString(),
      };
      setLocalDates(defaultDates);
      onChange(defaultDates);
    }
  }, []);

  useEffect(() => {
    if (value.startDate && value.endDate) {
      setLocalDates({
        startDate: value.startDate,
        endDate: value.endDate,
      });
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setShowInputs(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (field: 'startDate' | 'endDate', dateValue: string) => {
    const isoDate = dateValue ? new Date(dateValue).toISOString() : '';
    setLocalDates((prev) => ({
      ...prev,
      [field]: isoDate,
    }));
  };

  const handleApply = () => {
    if (localDates.startDate && localDates.endDate) {
      onChange(localDates);
      setShowInputs(false);
    }
  };

  const formatDisplay = (start: string, end: string) => {
    if (!start || !end) return 'Start Date - End Date';
    try {
      const formattedStart = format(
        typeof start === 'string' ? parseISO(start) : start,
        'dd MMM yyyy',
      );
      const formattedEnd = format(typeof end === 'string' ? parseISO(end) : end, 'dd MMM yyyy');

      return `${formattedStart} - ${formattedEnd}`;
    } catch {
      return 'Start Date - End Date';
    }
  };

  const getInputDateValue = (dateString: string) => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  return (
    <div className='lg:relative inline-block' ref={ref}>
      <Button variant='outline' onClick={() => setShowInputs(!showInputs)} icon={<FiCalendar />}>
        <span className='text-sm'>
          {formatDisplay(
            value.startDate || localDates.startDate,
            value.endDate || localDates.endDate,
          )}
        </span>
      </Button>

      {showInputs && (
        <div className='absolute left-10 lg:left-0 mt-2 p-4 border rounded-lg bg-white shadow-xs border-gray-200 z-10 flex flex-col gap-2'>
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium mb-1'>Start Date</label>
              <input
                type='date'
                className='w-full border border-gray-300 rounded-md px-3 py-2'
                value={getInputDateValue(localDates.startDate)}
                onChange={(e) => handleChange('startDate', e.target.value)}
                max={getInputDateValue(localDates.endDate)}
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>End Date</label>
              <input
                type='date'
                className='w-full border border-gray-300 rounded-md px-3 py-2'
                value={getInputDateValue(localDates.endDate)}
                onChange={(e) => handleChange('endDate', e.target.value)}
                min={getInputDateValue(localDates.startDate)}
              />
            </div>

            <div className='flex justify-between'>
              <Button
                variant='ghost'
                size='sm'
                onClick={() => {
                  setLocalDates({ startDate: '', endDate: '' });
                }}
              >
                Clear
              </Button>

              <Button
                size='sm'
                onClick={handleApply}
                disabled={!localDates.startDate || !localDates.endDate}
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
