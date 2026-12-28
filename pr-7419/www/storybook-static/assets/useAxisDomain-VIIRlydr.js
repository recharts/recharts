import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as e,r}from"./lib-ktIJx0Gg.js";import{t}from"./jsx-runtime-C_Dv-CC9.js";function i(n){let e={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...r(),...n.components};return o.jsxs(o.Fragment,{children:[o.jsxs(e.h1,{id:`usexaxisdomain-and-useyaxisdomain`,children:[o.jsx(e.code,{children:`useXAxisDomain`}),` and `,o.jsx(e.code,{children:`useYAxisDomain`})]}),`
`,o.jsx(e.p,{children:`These two hooks return the domain of the X and Y axes respectively.`}),`
`,o.jsx(e.p,{children:`The domain can be either numeric or categorical, depending on the type of axis.`}),`
`,o.jsx(e.p,{children:`Numeric domains will return an array of two numbers, representing the minimum and maximum values of the axis.`}),`
`,o.jsx(e.p,{children:`Categorical domains will return an array of values, representing the categories on the axis.
In case there are no data points, and in case of categorical axis that requires unique values but the data contains duplicates,
the categorical domain uses numerical index values instead of the actual values.`}),`
`,o.jsxs(e.p,{children:[`Both of these hooks will return `,o.jsx(e.code,{children:`undefined`}),` if called outside of a chart context or if the domain cannot be calculated.`]}),`
`,o.jsxs(e.p,{children:[`Both accept an optional `,o.jsx(e.code,{children:`axisId`}),` parameter to specify which axis to get the domain for.
If not provided, the default axis ID of `,o.jsx(e.code,{children:`0`}),` will be used.`]}),`
`,o.jsx(e.h2,{id:`example-usage`,children:`Example Usage`}),`
`,o.jsx(e.pre,{children:o.jsx(e.code,{className:`language-jsx`,children:`import React from 'react';
import { useXAxisDomain, useYAxisDomain, Line, YAxis, XAxis, LineChart } from 'recharts';

const MyComponent = () => {
  const xAxisDomain = useXAxisDomain();
  const yAxisDomain = useYAxisDomain();
  console.log('X Axis Domain:', xAxisDomain);
  console.log('Y Axis Domain:', yAxisDomain);
  return null;
};

const MyChart = () => (
  <LineChart data={data}>
    <XAxis dataKey="name" />
    <YAxis />
    <Line type="monotone" dataKey="value" />
    <MyComponent />
  </LineChart>
);
`})})]})}function a(n={}){let{wrapper:e}={...r(),...n.components};return e?o.jsx(e,{...n,children:o.jsx(i,{...n})}):i(n)}var o;function s(){return(s=n((()=>{o=t(),e()})))()}s();export{a as default};