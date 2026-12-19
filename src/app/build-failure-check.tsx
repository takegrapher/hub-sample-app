// INTENTIONAL BUILD FAILURE — for verifying that a failing web build is detected.
// This PR must not be merged. The module imported below does not exist,
// so `npx expo export -p web` fails while bundling.
import { missingValue } from './this-module-does-not-exist';
import { Text } from 'react-native';

export default function BuildFailureCheck() {
  return <Text>{String(missingValue)}</Text>;
}
