export const reactNativeArrQuestions = [
  // =====================================================
  // 1. REACT NATIVE FUNDAMENTALS
  // =====================================================

  {
    id: "what-is-react-native",
    number: 1,
    title: "What is React Native, and why do we use it?",
    description: [
      "React Native is an open-source framework developed by Meta that allows developers to build mobile applications for Android and iOS using JavaScript or TypeScript and React.",
      "Unlike traditional web applications, React Native renders native platform UI components instead of rendering the application inside a WebView.",
      "It allows developers to share much of their application code between Android and iOS while still accessing native device capabilities.",
    ],
    list: [
      "Cross-platform development using a shared codebase.",
      "Uses React concepts such as components, props, state, and Hooks.",
      "Renders native UI components.",
      "Supports native device features through platform APIs and libraries.",
      "Allows reusable components and faster development.",
    ],
    examples: [
      {
        id: "rn-first-component",
        number: "Example",
        subtitle: "A basic React Native component",
        code: `
import React from "react";
import { View, Text } from "react-native";

const App = () => {
  return (
    <View>
      <Text>Hello React Native!</Text>
    </View>
  );
};

export default App;
`,
        description:
          "View is commonly used as a layout container, while Text displays text in a React Native application.",
      },
    ],
    tip: "Remember: React Native uses React to build native mobile interfaces. It is not simply a website running inside a mobile application.",
  },

  {
    id: "react-native-vs-react",
    number: 2,
    title: "What is the difference between React and React Native?",
    description: [
      "React is a JavaScript library for building user interfaces. It is commonly used to build web applications.",
      "React Native is a framework that uses React concepts to build native mobile applications for platforms such as Android and iOS.",
    ],
    table: {
      headers: ["React", "React Native"],
      rows: [
        [
          "Primarily used for web applications.",
          "Used for native mobile applications.",
        ],
        [
          "Uses HTML elements such as div and p.",
          "Uses components such as View and Text.",
        ],
        [
          "Uses CSS for styling.",
          "Uses JavaScript style objects and StyleSheet.",
        ],
        ["Runs in a browser.", "Runs as a mobile application."],
        ["Uses the browser DOM.", "Renders native platform UI."],
        [
          "Web navigation commonly uses React Router.",
          "Mobile navigation commonly uses React Navigation or Expo Router.",
        ],
      ],
    },
    note: "React and React Native share React concepts, but their rendering environments and UI components are different.",
    tip: "In an interview, explain the difference using HTML div versus React Native View and browser DOM versus native UI.",
  },

  {
    id: "how-react-native-works",
    number: 3,
    title: "How does React Native work internally?",
    description: [
      "React Native allows JavaScript code to describe the user interface using React components. React Native then coordinates the rendering of that interface using its native rendering system.",
      "Modern React Native uses a New Architecture that includes Fabric for rendering, TurboModules for native modules, and JSI for communication between JavaScript and native code.",
      "The exact execution and rendering details depend on the React Native version and platform.",
    ],
    list: [
      "JavaScript or TypeScript contains application logic and React components.",
      "React calculates the changes required when the application updates.",
      "The renderer coordinates the native UI representation.",
      "Native platform components display the interface.",
      "Native modules provide access to platform functionality.",
    ],
    note: "Older React Native applications commonly used the asynchronous Bridge architecture. The New Architecture uses JSI-based interoperability and modernized rendering and module systems.",
    tip: "Learn the terms JSI, Fabric, and TurboModules. You may be asked about them in intermediate or advanced React Native interviews.",
  },

  {
    id: "react-native-components",
    number: 4,
    title: "What are the commonly used core components in React Native?",
    description: [
      "React Native provides built-in components that developers use to create mobile application interfaces. These components replace many familiar HTML elements.",
    ],
    table: {
      headers: ["Component", "Purpose"],
      rows: [
        ["View", "Container for layouts and grouping components."],
        ["Text", "Displays text content."],
        ["Image", "Displays images."],
        ["TextInput", "Accepts user input."],
        ["ScrollView", "Provides scrolling for content."],
        ["FlatList", "Efficiently renders large lists."],
        ["SectionList", "Displays grouped sections of data."],
        ["Pressable", "Handles press interactions."],
        ["ActivityIndicator", "Displays a loading indicator."],
        [
          "SafeAreaView",
          "Helps content avoid unsafe screen areas; use the recommended safe-area library for broader support.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-core-components-example",
        number: "Example",
        subtitle: "Using common React Native components",
        code: `
import React from "react";
import {
  View,
  Text,
  Image,
  Pressable
} from "react-native";

const Profile = () => {
  return (
    <View>
      <Image
        source={{ uri: "https://example.com/user.png" }}
        style={{ width: 100, height: 100 }}
      />

      <Text>Welcome to React Native</Text>

      <Pressable onPress={() => console.log("Pressed")}>
        <Text>Click Me</Text>
      </Pressable>
    </View>
  );
};

export default Profile;
`,
      },
    ],
    tip: "Do not use HTML tags such as div, span, or button directly in React Native.",
  },

  {
    id: "jsx-react-native",
    number: 5,
    title: "What is JSX in React Native?",
    description: [
      "JSX stands for JavaScript XML. It is a syntax extension that allows developers to describe UI structures using XML-like syntax inside JavaScript or TypeScript.",
      "React Native uses JSX to describe native components such as View, Text, Image, and TextInput.",
    ],
    examples: [
      {
        id: "rn-jsx-example",
        number: "Example",
        subtitle: "JSX component",
        code: `
import React from "react";
import { View, Text } from "react-native";

const Welcome = () => {
  const username = "Krishna";

  return (
    <View>
      <Text>Welcome, {username}</Text>
    </View>
  );
};

export default Welcome;
`,
      },
    ],
    tip: "JavaScript expressions can be inserted inside JSX using curly braces.",
  },

  {
    id: "props-state-react-native",
    number: 6,
    title: "What are props and state in React Native?",
    description: [
      "Props and state are used to manage data in React Native components.",
      "Props are values passed from a parent component to a child component. State is data managed within a component that can change over time.",
    ],
    table: {
      headers: ["Props", "State"],
      rows: [
        ["Passed from a parent component.", "Managed inside a component."],
        [
          "Read-only from the receiving component.",
          "Updated using a state setter.",
        ],
        [
          "Used to configure child components.",
          "Used for changing component data.",
        ],
        [
          "Changes when the parent provides new values.",
          "Changes when the setter is called.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-props-example",
        number: "Example 1",
        subtitle: "Passing props",
        code: `
import React from "react";
import { View, Text } from "react-native";

const User = ({ name }) => {
  return (
    <View>
      <Text>{name}</Text>
    </View>
  );
};

const App = () => {
  return <User name="Krishna" />;
};

export default App;
`,
      },
      {
        id: "rn-state-example",
        number: "Example 2",
        subtitle: "Using state",
        code: `
import React, { useState } from "react";
import { View, Text, Button } from "react-native";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>Count: {count}</Text>

      <Button
        title="Increase"
        onPress={() => setCount(count + 1)}
      />
    </View>
  );
};

export default Counter;
`,
      },
    ],
    tip: "Props configure a component; state controls data that changes inside a component.",
  },

  {
    id: "styling-react-native",
    number: 7,
    title: "How does styling work in React Native?",
    description: [
      "React Native uses JavaScript objects to define styles. The StyleSheet API can be used to organize and reuse style definitions.",
      "React Native styling is similar to CSS in concept, but it does not support every CSS property or syntax.",
    ],
    list: [
      "Style properties are generally written in camelCase.",
      "Most dimensions are numbers representing density-independent units.",
      "Flexbox is commonly used for layouts.",
      "Colors can be defined using supported color formats.",
      "Styles can be combined using arrays.",
    ],
    examples: [
      {
        id: "rn-stylesheet-example",
        number: "Example",
        subtitle: "Using StyleSheet",
        code: `
import React from "react";
import {
  View,
  Text,
  StyleSheet
} from "react-native";

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        React Native Styling
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222"
  }
});

export default App;
`,
      },
    ],
    note: "React Native does not use a browser CSS stylesheet. Properties such as boxShadow and platform-specific styling support depend on the React Native version.",
    tip: "Practice flexDirection, justifyContent, alignItems, flex, padding, margin, and position.",
  },

  {
    id: "flexbox-react-native",
    number: 8,
    title: "What is Flexbox in React Native?",
    description: [
      "Flexbox is a layout system used to arrange components inside a container. React Native uses Flexbox extensively for responsive mobile layouts.",
      "Unlike the web default, React Native uses flexDirection: 'column' by default.",
    ],
    list: [
      "flexDirection: Controls the main axis direction.",
      "justifyContent: Aligns children along the main axis.",
      "alignItems: Aligns children along the cross axis.",
      "flex: Controls how available space is distributed.",
      "flexWrap: Allows items to wrap onto multiple lines.",
    ],
    examples: [
      {
        id: "rn-flexbox-example",
        number: "Example",
        subtitle: "Horizontal layout",
        code: `
import React from "react";
import { View, Text } from "react-native";

const App = () => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center"
      }}
    >
      <Text>One</Text>
      <Text>Two</Text>
      <Text>Three</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "Remember that the default flexDirection in React Native is column, not row.",
  },

  {
    id: "scrollview-vs-flatlist",
    number: 9,
    title: "What is the difference between ScrollView and FlatList?",
    description: [
      "ScrollView and FlatList both allow users to scroll through content, but they work differently.",
      "ScrollView renders all its child components at once, while FlatList lazily renders items as they are needed and removes or recycles off-screen content according to its rendering behavior.",
    ],
    table: {
      headers: ["ScrollView", "FlatList"],
      rows: [
        ["Renders all children.", "Virtualizes list content."],
        ["Suitable for smaller content.", "Suitable for long lists."],
        ["Uses mapped child components commonly.", "Uses data and renderItem."],
        [
          "Can consume more memory for large lists.",
          "Offers list virtualization and performance options.",
        ],
        [
          "Does not provide built-in list item virtualization.",
          "Supports features such as keyExtractor and onEndReached.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-scrollview-example",
        number: "Example 1",
        subtitle: "Using ScrollView",
        code: `
import React from "react";
import {
  ScrollView,
  Text
} from "react-native";

const App = () => {
  return (
    <ScrollView>
      {Array.from({ length: 20 }, (_, index) => (
        <Text key={index}>
          Item {index + 1}
        </Text>
      ))}
    </ScrollView>
  );
};

export default App;
`,
      },
      {
        id: "rn-flatlist-example",
        number: "Example 2",
        subtitle: "Using FlatList",
        code: `
import React from "react";
import {
  FlatList,
  Text
} from "react-native";

const users = [
  { id: "1", name: "Krishna" },
  { id: "2", name: "Rahul" },
  { id: "3", name: "Aman" }
];

const App = () => {
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Text>{item.name}</Text>
      )}
    />
  );
};

export default App;
`,
      },
    ],
    warning:
      "Avoid placing a large FlatList inside a ScrollView with the same scrolling direction. It can interfere with virtualization and list performance.",
    tip: "For large API-driven lists, prefer FlatList or SectionList over ScrollView.",
  },

  {
    id: "flatlist-keyextractor",
    number: 10,
    title: "What is keyExtractor in FlatList?",
    description: [
      "keyExtractor is a FlatList property used to generate a unique key for each item.",
      "React uses keys to identify items between renders, helping it update lists correctly when items are added, removed, or reordered.",
    ],
    examples: [
      {
        id: "rn-keyextractor-example",
        number: "Example",
        subtitle: "Using keyExtractor",
        code: `
import React from "react";
import { FlatList, Text } from "react-native";

const users = [
  { id: "101", name: "Aman" },
  { id: "102", name: "Rahul" },
  { id: "103", name: "Krishna" }
];

const App = () => {
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Text>{item.name}</Text>
      )}
    />
  );
};

export default App;
`,
      },
    ],
    note: "Use stable unique IDs whenever possible. Avoid using array indexes as keys when list items can be reordered or removed.",
    tip: "Be prepared to explain why stable keys matter for list reconciliation.",
  },

  // =====================================================
  // 2. REACT HOOKS
  // =====================================================

  {
    id: "usestate-react-native",
    number: 11,
    title: "What is useState in React Native?",
    description: [
      "useState is a React Hook that allows functional components to store and update state.",
      "When the state setter is called with a new value, React schedules a render so the UI can reflect the updated state.",
    ],
    examples: [
      {
        id: "rn-usestate-example",
        number: "Example",
        subtitle: "Counter using useState",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable
} from "react-native";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>{count}</Text>

      <Pressable
        onPress={() => setCount((prev) => prev + 1)}
      >
        <Text>Increase</Text>
      </Pressable>
    </View>
  );
};

export default Counter;
`,
      },
    ],
    tip: "When the next state depends on the previous state, prefer the functional updater form.",
  },

  {
    id: "useeffect-react-native",
    number: 12,
    title: "What is useEffect in React Native?",
    description: [
      "useEffect is a React Hook used to synchronize a component with external systems, such as API requests, event subscriptions, timers, and other side effects.",
      "It runs after React commits the component update. Its dependency array controls when the effect should be set up again.",
    ],
    list: [
      "No dependency array: the effect runs after every committed render.",
      "Empty dependency array: the effect runs after the initial mount.",
      "Dependency array with values: the effect runs after mount and when a dependency changes.",
      "Cleanup function: used to unsubscribe, clear timers, or cancel supported work.",
    ],
    examples: [
      {
        id: "rn-useeffect-example",
        number: "Example",
        subtitle: "Using useEffect",
        code: `
import React, { useEffect, useState } from "react";
import {
  View,
  Text
} from "react-native";

const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);

  return (
    <View>
      <Text>{count}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    warning:
      "Do not use an effect when a value can be calculated directly during rendering. Unnecessary effects can create extra renders and complicated logic.",
    tip: "Understand dependencies and cleanup functions. These are frequently asked in React Native interviews.",
  },

  {
    id: "usememo-usecallback",
    number: 13,
    title: "What are useMemo and useCallback?",
    description: [
      "useMemo and useCallback are React Hooks used for memoization.",
      "useMemo caches a calculated value between renders when its dependencies have not changed. useCallback caches a function definition between renders when its dependencies have not changed.",
    ],
    table: {
      headers: ["useMemo", "useCallback"],
      rows: [
        ["Caches a calculated value.", "Caches a function definition."],
        ["Returns the memoized result.", "Returns the memoized function."],
        [
          "Useful for expensive calculations.",
          "Useful when function identity matters.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-usememo-example",
        number: "Example 1",
        subtitle: "Using useMemo",
        code: `
import React, { useMemo } from "react";
import { Text } from "react-native";

const Product = ({ price, quantity }) => {
  const total = useMemo(() => {
    return price * quantity;
  }, [price, quantity]);

  return <Text>Total: {total}</Text>;
};

export default Product;
`,
      },
      {
        id: "rn-usecallback-example",
        number: "Example 2",
        subtitle: "Using useCallback",
        code: `
import React, { useCallback } from "react";
import {
  Pressable,
  Text
} from "react-native";

const Button = ({ onSave }) => {
  const handlePress = useCallback(() => {
    onSave();
  }, [onSave]);

  return (
    <Pressable onPress={handlePress}>
      <Text>Save</Text>
    </Pressable>
  );
};

export default Button;
`,
      },
    ],
    note: "Memoization is not automatically beneficial. Use it when it addresses a measured performance issue or when stable identity is required.",
    tip: "useMemo returns a value; useCallback returns a function.",
  },

  {
    id: "useref-react-native",
    number: 14,
    title: "What is useRef in React Native?",
    description: [
      "useRef is a React Hook that stores a mutable value between renders without causing a re-render when that value changes.",
      "It is commonly used to access TextInput methods, hold timer IDs, and store values that do not need to trigger UI updates.",
    ],
    examples: [
      {
        id: "rn-useref-example",
        number: "Example",
        subtitle: "Focusing a TextInput",
        code: `
import React, { useRef } from "react";
import {
  View,
  TextInput,
  Button
} from "react-native";

const App = () => {
  const inputRef = useRef(null);

  return (
    <View>
      <TextInput
        ref={inputRef}
        placeholder="Enter your name"
      />

      <Button
        title="Focus Input"
        onPress={() => inputRef.current?.focus()}
      />
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "Unlike state, changing a ref does not trigger a re-render.",
  },

  {
    id: "custom-hooks-react-native",
    number: 15,
    title: "What are custom Hooks in React Native?",
    description: [
      "A custom Hook is a JavaScript function whose name starts with use and that can call other React Hooks.",
      "Custom Hooks allow developers to reuse stateful logic across multiple components without duplicating the same implementation.",
    ],
    examples: [
      {
        id: "rn-custom-hook-example",
        number: "Example",
        subtitle: "Creating a useCounter Hook",
        code: `
import { useState } from "react";

const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  const decrease = () => {
    setCount((prev) => prev - 1);
  };

  return {
    count,
    increase,
    decrease
  };
};

export default useCounter;
`,
      },
      {
        id: "rn-custom-hook-use-example",
        number: "Example 2",
        subtitle: "Using the custom Hook",
        code: `
import React from "react";
import { View, Text, Button } from "react-native";
import useCounter from "./useCounter";

const App = () => {
  const { count, increase, decrease } = useCounter();

  return (
    <View>
      <Text>{count}</Text>
      <Button title="Increase" onPress={increase} />
      <Button title="Decrease" onPress={decrease} />
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "Custom Hooks share logic, not automatically shared state. Each component calling a Hook gets its own Hook state unless the logic connects to a shared store or context.",
  },

  // =====================================================
  // 3. NAVIGATION AND USER INTERACTION
  // =====================================================

  {
    id: "react-navigation",
    number: 16,
    title: "What is React Navigation?",
    description: [
      "React Navigation is a popular navigation library for React Native applications.",
      "It allows developers to move between screens and build navigation patterns such as stack navigation, bottom tabs, and drawer navigation.",
    ],
    list: [
      "Stack Navigation: moves between screens in a stack.",
      "Bottom Tab Navigation: provides tabs at the bottom of the screen.",
      "Drawer Navigation: provides a slide-out navigation menu.",
      "Nested Navigation: combines multiple navigators.",
    ],
    examples: [
      {
        id: "rn-navigation-example",
        number: "Example",
        subtitle: "Basic stack navigation",
        code: `
import React from "react";
import { Button, View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const HomeScreen = ({ navigation }) => (
  <View>
    <Text>Home Screen</Text>
    <Button
      title="Go to Profile"
      onPress={() => navigation.navigate("Profile")}
    />
  </View>
);

const ProfileScreen = () => (
  <View>
    <Text>Profile Screen</Text>
  </View>
);

const App = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
`,
      },
    ],
    note: "Install the required React Navigation packages and their native dependencies according to the current React Native setup and platform.",
  },

  {
    id: "pass-data-navigation",
    number: 17,
    title: "How do you pass data between screens in React Native?",
    description: [
      "In React Navigation, data can be passed to another screen through route parameters.",
      "The receiving screen can access those values using the route prop or the useRoute Hook.",
    ],
    examples: [
      {
        id: "rn-navigation-params-example",
        number: "Example",
        subtitle: "Passing and receiving parameters",
        code: `
import React from "react";
import {
  View,
  Text,
  Button
} from "react-native";

const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Button
        title="Open Profile"
        onPress={() =>
          navigation.navigate("Profile", {
            userId: 101,
            username: "Krishna"
          })
        }
      />
    </View>
  );
};

const ProfileScreen = ({ route }) => {
  const { userId, username } = route.params;

  return (
    <View>
      <Text>ID: {userId}</Text>
      <Text>Name: {username}</Text>
    </View>
  );
};
`,
      },
    ],
    tip: "Use route.params to read navigation parameters. Define appropriate parameter types when using TypeScript.",
  },

  {
    id: "pressable-vs-touchable",
    number: 18,
    title: "What is the difference between Pressable and TouchableOpacity?",
    description: [
      "Pressable and TouchableOpacity are React Native components used to handle touch interactions.",
      "Pressable provides callbacks and style options for different press states, while TouchableOpacity reduces opacity when pressed.",
    ],
    table: {
      headers: ["Pressable", "TouchableOpacity"],
      rows: [
        [
          "Modern flexible interaction component.",
          "Touchable component with opacity feedback.",
        ],
        [
          "Supports onPressIn, onPressOut, onLongPress, and onPress.",
          "Supports common touch callbacks.",
        ],
        [
          "Can style based on pressed state.",
          "Provides built-in opacity feedback.",
        ],
        [
          "Suitable for custom interactions.",
          "Useful for simple opacity-based feedback.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-pressable-example",
        number: "Example",
        subtitle: "Using Pressable",
        code: `
import React from "react";
import {
  Pressable,
  Text
} from "react-native";

const App = () => {
  return (
    <Pressable
      onPress={() => console.log("Pressed")}
      style={({ pressed }) => ({
        backgroundColor: pressed ? "#999" : "#222",
        padding: 15
      })}
    >
      <Text style={{ color: "#fff" }}>
        Press Me
      </Text>
    </Pressable>
  );
};

export default App;
`,
      },
    ],
    tip: "Pressable is a good default when you need flexible press-state styling.",
  },

  {
    id: "textinput-react-native",
    number: 19,
    title: "What is TextInput in React Native?",
    description: [
      "TextInput is a core React Native component that allows users to enter text, numbers, passwords, and other input values.",
      "It supports properties such as value, onChangeText, placeholder, secureTextEntry, keyboardType, and autoCapitalize.",
    ],
    examples: [
      {
        id: "rn-textinput-example",
        number: "Example",
        subtitle: "Controlled TextInput",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput
} from "react-native";

const App = () => {
  const [name, setName] = useState("");

  return (
    <View>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />

      <Text>Your name: {name}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "In React Native, onChangeText directly receives the updated text string.",
  },

  {
    id: "keyboard-handling",
    number: 20,
    title: "How do you handle the keyboard in React Native?",
    description: [
      "When a user focuses on a TextInput, the mobile keyboard appears. Developers need to ensure that the keyboard does not hide important form fields or buttons.",
      "React Native provides KeyboardAvoidingView and Keyboard APIs. ScrollView and platform-specific keyboard settings are also commonly used.",
    ],
    examples: [
      {
        id: "rn-keyboard-example",
        number: "Example",
        subtitle: "Using KeyboardAvoidingView",
        code: `
import React from "react";
import {
  KeyboardAvoidingView,
  TextInput,
  Platform,
  View
} from "react-native";

const App = () => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ padding: 20 }}>
        <TextInput placeholder="Enter your email" />
        <TextInput placeholder="Enter your password" />
      </View>
    </KeyboardAvoidingView>
  );
};

export default App;
`,
      },
    ],
    note: "The best keyboard behavior depends on the screen layout, platform, and navigation structure. Test on both Android and iOS.",
  },

  // =====================================================
  // 4. API, STORAGE AND DEVICE FEATURES
  // =====================================================

  {
    id: "api-integration-react-native",
    number: 21,
    title: "How do you call an API in React Native?",
    description: [
      "React Native supports network requests using the standard JavaScript fetch API or libraries such as Axios.",
      "API requests are commonly handled using async/await, with loading and error states to provide feedback to users.",
    ],
    examples: [
      {
        id: "rn-fetch-api-example",
        number: "Example",
        subtitle: "Fetching API data",
        code: `
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator
} from "react-native";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>{error}</Text>;
  }

  return (
    <View>
      {users.map((user) => (
        <Text key={user.id}>{user.name}</Text>
      ))}
    </View>
  );
};

export default App;
`,
      },
    ],
    warning:
      "For production applications, also consider request cancellation, screen focus behavior, retry handling, authentication, and network failures.",
  },

  {
    id: "async-storage",
    number: 22,
    title: "What is AsyncStorage in React Native?",
    description: [
      "AsyncStorage is an asynchronous, persistent key-value storage solution commonly used to store small pieces of non-sensitive application data.",
      "It can be used for preferences, onboarding completion flags, and cached application settings.",
    ],
    list: [
      "Stores data as key-value pairs.",
      "Provides asynchronous methods.",
      "Data can persist after the application is closed.",
      "It is not designed for storing secrets or sensitive credentials.",
    ],
    examples: [
      {
        id: "rn-async-storage-example",
        number: "Example",
        subtitle: "Saving and reading data",
        code: `
import AsyncStorage from "@react-native-async-storage/async-storage";

// Save data
const saveUser = async () => {
  try {
    await AsyncStorage.setItem("username", "Krishna");
  } catch (error) {
    console.log(error);
  }
};

// Read data
const getUser = async () => {
  try {
    const username = await AsyncStorage.getItem("username");
    return username;
  } catch (error) {
    console.log(error);
  }
};

// Remove data
const removeUser = async () => {
  await AsyncStorage.removeItem("username");
};
`,
      },
    ],
    warning:
      "Do not store passwords, private keys, or sensitive authentication tokens in ordinary AsyncStorage. Use platform-backed secure storage for sensitive values.",
  },

  {
    id: "async-storage-vs-secure-storage",
    number: 23,
    title: "What is the difference between AsyncStorage and Secure Storage?",
    description: [
      "AsyncStorage is intended for ordinary persistent application data. Secure storage uses platform-backed security mechanisms to protect sensitive information.",
      "In Expo applications, developers commonly use expo-secure-store. In bare React Native applications, an appropriate maintained secure-storage library can be selected.",
    ],
    table: {
      headers: ["AsyncStorage", "Secure Storage"],
      rows: [
        ["General key-value storage.", "Designed for sensitive values."],
        [
          "Not intended for secrets.",
          "Uses platform-backed secure mechanisms.",
        ],
        [
          "Useful for preferences and cached data.",
          "Useful for tokens and credentials.",
        ],
        [
          "Data protection is not equivalent to a secure vault.",
          "Protection depends on platform capabilities and implementation.",
        ],
      ],
    },
    tip: "Use AsyncStorage for preferences and SecureStore or an appropriate secure-storage solution for sensitive tokens.",
  },

  {
    id: "platform-react-native",
    number: 24,
    title: "What is Platform in React Native?",
    description: [
      "Platform is a React Native API that provides information about the current operating system.",
      "It helps developers write platform-specific logic for Android, iOS, and other supported platforms.",
    ],
    examples: [
      {
        id: "rn-platform-example",
        number: "Example",
        subtitle: "Platform-specific styling",
        code: `
import React from "react";
import {
  View,
  Text,
  Platform
} from "react-native";

const App = () => {
  const platformName = Platform.OS;

  return (
    <View
      style={{
        padding: Platform.OS === "ios" ? 20 : 10
      }}
    >
      <Text>Running on {platformName}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    note: "Platform.select() can also be used to choose values based on the current platform.",
  },

  {
    id: "dimensions-usewindowdimensions",
    number: 25,
    title: "What is the difference between Dimensions and useWindowDimensions?",
    description: [
      "Dimensions is a React Native API that provides screen or window dimensions. useWindowDimensions is a Hook that automatically updates when the window dimensions change.",
      "For responsive component layouts, useWindowDimensions is often convenient because the component updates when the available window size changes.",
    ],
    table: {
      headers: ["Dimensions", "useWindowDimensions"],
      rows: [
        ["Imperative API.", "React Hook."],
        [
          "Read dimensions using Dimensions.get().",
          "Returns width, height, scale, and fontScale.",
        ],
        [
          "Use event listeners when tracking changes manually.",
          "Automatically updates with window changes.",
        ],
        [
          "Can be used outside components.",
          "Must be called inside a function component or custom Hook.",
        ],
      ],
    },
    examples: [
      {
        id: "rn-windowdimensions-example",
        number: "Example",
        subtitle: "Responsive layout",
        code: `
import React from "react";
import {
  View,
  Text,
  useWindowDimensions
} from "react-native";

const App = () => {
  const { width } = useWindowDimensions();

  return (
    <View style={{ padding: width > 600 ? 40 : 16 }}>
      <Text>Screen width: {width}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
  },

  {
    id: "appstate-react-native",
    number: 26,
    title: "What is AppState in React Native?",
    description: [
      "AppState is a React Native API that provides information about the current state of the application.",
      "It can help developers respond when an application moves between active, background, and inactive states.",
    ],
    examples: [
      {
        id: "rn-appstate-example",
        number: "Example",
        subtitle: "Listening to AppState changes",
        code: `
import React, { useEffect, useState } from "react";
import {
  AppState,
  Text,
  View
} from "react-native";

const App = () => {
  const [appState, setAppState] = useState(
    AppState.currentState
  );

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextState) => {
        setAppState(nextState);
      }
    );

    return () => subscription.remove();
  }, []);

  return (
    <View>
      <Text>App State: {appState}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "AppState is useful for pausing tasks, refreshing data, and responding to foreground/background transitions.",
  },

  {
    id: "permissions-react-native",
    number: 27,
    title: "How do you handle device permissions in React Native?",
    description: [
      "Mobile operating systems protect sensitive device features such as the camera, microphone, location, and photo library using permissions.",
      "An application must declare the required permissions and request runtime permission where the platform requires it.",
      "The exact implementation depends on the library and whether the application uses Expo or bare React Native.",
    ],
    list: [
      "Declare required permissions in the appropriate platform configuration.",
      "Request permission before accessing a protected feature.",
      "Check whether permission was granted, denied, or permanently blocked.",
      "Explain why the feature needs permission.",
      "Handle denied permissions gracefully.",
    ],
    note: "For Expo applications, many device APIs provide permission methods. Bare React Native applications may use platform APIs or a suitable permissions library.",
  },

  {
    id: "image-picker-react-native",
    number: 28,
    title: "How do you select an image from the gallery?",
    description: [
      "An image-picker library allows users to select photos or videos from the device's media library.",
      "For example, applications using Expo can use expo-image-picker. Bare React Native applications can use a compatible native image-picker library.",
    ],
    examples: [
      {
        id: "rn-image-picker-example",
        number: "Example",
        subtitle: "Selecting an image with Expo ImagePicker",
        code: `
import React, { useState } from "react";
import {
  View,
  Button,
  Image
} from "react-native";
import * as ImagePicker from "expo-image-picker";

const App = () => {
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View>
      <Button title="Choose Image" onPress={pickImage} />

      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 200, height: 200 }}
        />
      )}
    </View>
  );
};

export default App;
`,
      },
    ],
    note: "This example uses Expo ImagePicker. Install and configure it according to the Expo SDK version used by your project.",
  },

  // =====================================================
  // 5. PERFORMANCE AND ADVANCED CONCEPTS
  // =====================================================

  {
    id: "react-native-performance",
    number: 29,
    title: "How do you improve React Native application performance?",
    description: [
      "Performance optimization means reducing unnecessary rendering, improving list behavior, managing expensive operations, and keeping the user interface responsive.",
    ],
    list: [
      "Use FlatList or SectionList for large collections.",
      "Provide stable keys for list items.",
      "Avoid unnecessary state updates and re-renders.",
      "Use React.memo, useMemo, and useCallback when they provide a measurable benefit.",
      "Optimize images and avoid unnecessarily large assets.",
      "Avoid expensive calculations during rendering.",
      "Use appropriate pagination or infinite scrolling.",
      "Profile performance on real devices and release builds.",
      "Move CPU-intensive work away from the UI-critical JavaScript execution path when necessary.",
    ],
    note: "Do not add memoization everywhere. Measure performance first and optimize the actual bottleneck.",
    tip: "A strong interview answer should include FlatList optimization, image optimization, avoiding unnecessary renders, and profiling.",
  },

  {
    id: "react-memo",
    number: 30,
    title: "What is React.memo in React Native?",
    description: [
      "React.memo is a higher-order component that can skip rendering a component when its props have not changed according to its comparison.",
      "It is useful when a component renders frequently with the same props and rendering it is relatively expensive.",
    ],
    examples: [
      {
        id: "rn-reactmemo-example",
        number: "Example",
        subtitle: "Using React.memo",
        code: `
import React from "react";
import {
  View,
  Text
} from "react-native";

const UserCard = React.memo(({ name }) => {
  console.log("UserCard rendered");

  return (
    <View>
      <Text>{name}</Text>
    </View>
  );
});

export default UserCard;
`,
      },
    ],
    note: "React.memo performs a shallow comparison of props by default. New object and function references can still cause a memoized component to render.",
  },

  {
    id: "bridge-jsi-fabric-turbomodules",
    number: 31,
    title: "What are Bridge, JSI, Fabric, and TurboModules?",
    description: [
      "These terms describe important parts of React Native's architecture and how JavaScript interacts with native platform functionality.",
    ],
    table: {
      headers: ["Term", "Meaning"],
      rows: [
        [
          "Bridge",
          "The older asynchronous communication mechanism between JavaScript and native code.",
        ],
        [
          "JSI",
          "JavaScript Interface that enables JavaScript and C++ interoperability.",
        ],
        ["Fabric", "React Native's modern rendering system."],
        [
          "TurboModules",
          "The modern native module system designed for more efficient native module access.",
        ],
      ],
    },
    note: "The New Architecture modernizes React Native's rendering and native module systems. JSI is a foundational part of this architecture.",
  },

  {
    id: "native-modules",
    number: 32,
    title: "What are Native Modules in React Native?",
    description: [
      "Native Modules allow JavaScript code to access functionality implemented using native platform technologies such as Kotlin, Java, Swift, or Objective-C.",
      "They are useful when an application needs access to platform functionality or a native SDK that is not exposed by the existing JavaScript APIs.",
    ],
    list: [
      "Access native platform APIs.",
      "Integrate third-party native SDKs.",
      "Implement platform-specific functionality.",
      "Expose native methods to JavaScript.",
    ],
    tip: "A native module is useful when a JavaScript library or existing React Native API does not provide the required native functionality.",
  },

  {
    id: "deep-linking-react-native",
    number: 33,
    title: "What is Deep Linking in React Native?",
    description: [
      "Deep Linking allows a mobile application to open a specific screen or content using a URL.",
      "For example, tapping a link such as myapp://profile/101 can open a particular profile screen when the application is configured to handle that link.",
    ],
    list: [
      "Custom URL schemes.",
      "Android App Links.",
      "iOS Universal Links.",
      "Navigation integration.",
      "Handling incoming URLs when the app is already open or launched from a closed state.",
    ],
    note: "Deep linking requires platform configuration and appropriate navigation linking configuration. Securely validate incoming parameters.",
  },

  {
    id: "debugging-react-native",
    number: 34,
    title: "How do you debug a React Native application?",
    description: [
      "Debugging helps developers identify and fix JavaScript errors, native crashes, layout problems, and performance issues.",
    ],
    list: [
      "Use React Native DevTools for supported debugging workflows.",
      "Use console.log for simple debugging.",
      "Inspect component rendering with React DevTools.",
      "Use Android Studio and Logcat for Android native issues.",
      "Use Xcode tools and device logs for iOS native issues.",
      "Test on physical devices as well as simulators.",
      "Use profiling tools to investigate performance problems.",
    ],
    tip: "Be ready to explain how you debug a JavaScript error differently from a native Android or iOS crash.",
  },

  {
    id: "testing-react-native",
    number: 35,
    title: "How do you test React Native applications?",
    description: [
      "Testing ensures that application components, user interactions, and important workflows behave as expected.",
      "React Native projects commonly use Jest and React Native Testing Library for unit and component tests. End-to-end testing tools can validate complete application flows.",
    ],
    list: [
      "Unit tests: test individual functions and utilities.",
      "Component tests: test rendered UI and user interactions.",
      "Integration tests: test how multiple parts work together.",
      "End-to-end tests: test complete user workflows on a device or simulator.",
      "Manual testing: verify behavior on Android and iOS devices.",
    ],
    tip: "Understand the difference between unit, component, integration, and end-to-end testing.",
  },

  // =====================================================
  // 6. PRACTICAL REACT NATIVE CODING QUESTIONS
  // =====================================================

  {
    id: "rn-coding-counter",
    number: 36,
    title: "How do you create a counter application in React Native?",
    description: [
      "This is a common beginner coding question. The goal is to create a counter with increment, decrement, and reset functionality using useState.",
    ],
    examples: [
      {
        id: "rn-counter-solution",
        number: "Solution",
        subtitle: "Counter application",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet
} from "react-native";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.count}>{count}</Text>

      <Button
        title="Increase"
        onPress={() => setCount((prev) => prev + 1)}
      />

      <Button
        title="Decrease"
        onPress={() => setCount((prev) => prev - 1)}
      />

      <Button
        title="Reset"
        onPress={() => setCount(0)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12
  },
  count: {
    fontSize: 30,
    fontWeight: "bold"
  }
});

export default Counter;
`,
      },
    ],
    tip: "Practice adding a minimum value of zero and disabling the decrement button when the count reaches zero.",
  },

  {
    id: "rn-coding-todo",
    number: 37,
    title: "How do you create a Todo List in React Native?",
    description: [
      "A Todo List is a common practical interview task. It tests state management, TextInput, Pressable, list rendering, and item deletion.",
    ],
    examples: [
      {
        id: "rn-todo-solution",
        number: "Solution",
        subtitle: "Todo List application",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable
} from "react-native";

const TodoApp = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    const value = task.trim();

    if (!value) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: value
      }
    ]);

    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        value={task}
        onChangeText={setTask}
        placeholder="Enter task"
      />

      <Pressable onPress={addTodo}>
        <Text>Add Task</Text>
      </Pressable>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 12
            }}
          >
            <Text>{item.title}</Text>

            <Pressable
              onPress={() => deleteTodo(item.id)}
            >
              <Text>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

export default TodoApp;
`,
      },
    ],
    tip: "After completing this task, add edit, complete, and persistent-storage functionality.",
  },

  {
    id: "rn-coding-search-filter",
    number: 38,
    title: "How do you implement search and filter functionality?",
    description: [
      "Search functionality allows users to find items by entering text. The filter method can be used to create a filtered array based on the search query.",
    ],
    examples: [
      {
        id: "rn-search-solution",
        number: "Solution",
        subtitle: "Searchable list",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList
} from "react-native";

const users = [
  { id: "1", name: "Krishna" },
  { id: "2", name: "Rahul" },
  { id: "3", name: "Aman" },
  { id: "4", name: "Rohit" }
];

const App = () => {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Search users"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>{item.name}</Text>
        )}
        ListEmptyComponent={
          <Text>No users found</Text>
        }
      />
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "For a large remote dataset, consider debouncing the query and calling a search API instead of filtering the entire dataset on every keystroke.",
  },

  {
    id: "rn-coding-form-validation",
    number: 39,
    title: "How do you create a login form with validation?",
    description: [
      "A login form collects user credentials and validates required fields before submitting them to an authentication API.",
      "Client-side validation improves user experience, but the server must still validate credentials and enforce security.",
    ],
    examples: [
      {
        id: "rn-login-solution",
        number: "Solution",
        subtitle: "Basic login form",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable
} from "react-native";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      setError("All fields are required");
      return;
    }

    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      setError("Enter a valid email");
      return;
    }

    setError("");
    console.log("Submit login request");
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {!!error && <Text>{error}</Text>}

      <Pressable onPress={handleLogin}>
        <Text>Login</Text>
      </Pressable>
    </View>
  );
};

export default Login;
`,
      },
    ],
    warning:
      "Never treat client-side validation as authentication. Send credentials securely to a backend over HTTPS and handle server responses safely.",
  },

  {
    id: "rn-coding-pagination",
    number: 40,
    title: "How do you implement pagination or infinite scrolling?",
    description: [
      "Pagination loads data in smaller batches instead of downloading an entire dataset at once.",
      "In React Native, FlatList provides the onEndReached callback, which can be used to load the next page when the user approaches the end of the list.",
    ],
    examples: [
      {
        id: "rn-pagination-solution",
        number: "Solution",
        subtitle: "FlatList pagination pattern",
        code: `
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Text,
  ActivityIndicator
} from "react-native";

const App = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadUsers = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const response = await fetch(
        \`https://example.com/users?page=\${page}\`
      );

      if (!response.ok) {
        throw new Error("Unable to load users");
      }

      const data = await response.json();

      setUsers((prev) => [...prev, ...data.users]);
      setHasMore(data.users.length > 0);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Text>{item.name}</Text>
      )}
      onEndReached={loadUsers}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loading ? <ActivityIndicator /> : null
      }
    />
  );
};

export default App;
`,
      },
    ],
    warning:
      "This is a basic pagination pattern. Production code should also prevent duplicate requests, handle retries, account for API page limits, and reset data when filters change.",
    tip: "Understand onEndReached, onEndReachedThreshold, loading state, and page state.",
  },

  {
    id: "rn-coding-pull-refresh",
    number: 41,
    title: "How do you implement pull-to-refresh in FlatList?",
    description: [
      "Pull-to-refresh allows users to pull down a list to request fresh data.",
      "FlatList supports this behavior through refreshing and onRefresh props.",
    ],
    examples: [
      {
        id: "rn-refresh-solution",
        number: "Solution",
        subtitle: "Pull-to-refresh example",
        code: `
import React, { useCallback, useState } from "react";
import {
  FlatList,
  Text
} from "react-native";

const App = () => {
  const [data, setData] = useState(["One", "Two"]);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      const response = await fetch(
        "https://example.com/items"
      );

      if (!response.ok) {
        throw new Error("Refresh failed");
      }

      const result = await response.json();
      setData(result.items);
    } catch (error) {
      console.log(error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => \`\${item}-\${index}\`}
      renderItem={({ item }) => <Text>{item}</Text>}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
};

export default App;
`,
      },
    ],
  },

  {
    id: "rn-coding-debounce",
    number: 42,
    title: "How do you implement debouncing in React Native?",
    description: [
      "Debouncing delays the execution of a function until a specified period has passed without another call.",
      "It is useful for search inputs because it prevents an API request from being sent after every keystroke.",
    ],
    examples: [
      {
        id: "rn-debounce-solution",
        number: "Solution",
        subtitle: "Debounced search using useEffect",
        code: `
import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  Text
} from "react-native";

const App = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    console.log("Search API:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <View>
      <TextInput
        placeholder="Search"
        value={search}
        onChangeText={setSearch}
      />

      <Text>Search: {debouncedSearch}</Text>
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "The cleanup function clears the previous timer whenever the input changes before the delay completes.",
  },

  {
    id: "rn-coding-theme-toggle",
    number: 43,
    title: "How do you implement dark mode and light mode?",
    description: [
      "A theme system allows an application to switch between light and dark appearances.",
      "The selected theme can be stored in state or Context and shared across the application's components.",
    ],
    examples: [
      {
        id: "rn-theme-solution",
        number: "Solution",
        subtitle: "Basic theme toggle",
        code: `
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable
} from "react-native";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const backgroundColor = darkMode ? "#111" : "#fff";
  const textColor = darkMode ? "#fff" : "#111";

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor
      }}
    >
      <Text style={{ color: textColor }}>
        {darkMode ? "Dark Mode" : "Light Mode"}
      </Text>

      <Pressable onPress={() => setDarkMode((prev) => !prev)}>
        <Text style={{ color: textColor }}>
          Toggle Theme
        </Text>
      </Pressable>
    </View>
  );
};

export default App;
`,
      },
    ],
    tip: "For a larger application, use Context or a theme provider instead of managing the theme separately in every screen.",
  },

  {
    id: "rn-coding-api-flatlist",
    number: 44,
    title: "How do you display API data using FlatList?",
    description: [
      "This practical question combines API integration, useEffect, useState, loading indicators, error handling, and FlatList.",
    ],
    examples: [
      {
        id: "rn-api-flatlist-solution",
        number: "Solution",
        subtitle: "Display users from an API",
        code: `
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator
} from "react-native";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const result = await response.json();
        setUsers(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>{error}</Text>;
  }

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ padding: 15 }}>
          <Text>{item.name}</Text>
          <Text>{item.email}</Text>
        </View>
      )}
    />
  );
};

export default App;
`,
      },
    ],
    tip: "Practice this example until you can write it without looking at the answer.",
  },

  {
    id: "rn-coding-reusable-button",
    number: 45,
    title: "How do you create a reusable Button component?",
    description: [
      "Reusable components help maintain a consistent UI and avoid repeating the same code across multiple screens.",
      "A reusable button can accept props such as title, onPress, disabled, and style.",
    ],
    examples: [
      {
        id: "rn-reusable-button-solution",
        number: "Solution",
        subtitle: "Reusable Button",
        code: `
import React from "react";
import {
  Pressable,
  Text,
  StyleSheet
} from "react-native";

const CustomButton = ({
  title,
  onPress,
  disabled = false
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 8,
    alignItems: "center"
  },
  pressed: {
    opacity: 0.7
  },
  disabled: {
    opacity: 0.4
  },
  text: {
    color: "#fff",
    fontWeight: "bold"
  }
});

export default CustomButton;
`,
      },
    ],
    tip: "Try extending the component with loading state, custom colors, sizes, and an optional icon.",
  },
];

export default reactNativeArrQuestions;
