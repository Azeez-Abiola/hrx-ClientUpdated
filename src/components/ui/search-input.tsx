import { Input } from '@chakra-ui/react';
import { InputGroup } from './input-group';
import { FiSearch } from 'react-icons/fi';

export const SearchInput = () => {
  return (
    <InputGroup startElement={<FiSearch color='#667085' size='20px' />}>
      <Input
        placeholder='Search'
        _placeholder={{ color: '#667085', paddingLeft: '6px' }}
        h='44px'
        rounded='8px'
        border='1px solid #D0D5DD'
        bg='white'
        boxShadow='xs'
        id='search'
      />
    </InputGroup>
  );
};