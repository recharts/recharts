import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n}from"./lib-B_zHtJDF.js";import{t as r}from"./jsx-runtime-Db652ng7.js";function i(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(t.h1,{id:`usexaxisdomain-and-useyaxisdomain`,children:[(0,o.jsx)(t.code,{children:`useXAxisDomain`}),` and `,(0,o.jsx)(t.code,{children:`useYAxisDomain`})]}),`
`,(0,o.jsx)(t.p,{children:`These two hooks return the domain of the X and Y axes respectively.`}),`
`,(0,o.jsx)(t.p,{children:`The domain can be either numeric or categorical, depending on the type of axis.`}),`
`,(0,o.jsx)(t.p,{children:`Numeric domains will return an array of two numbers, representing the minimum and maximum values of the axis.`}),`
`,(0,o.jsx)(t.p,{children:`Categorical domains will return an array of values, representing the categories on the axis.
In case there are no data points, and in case of categorical axis that requires unique values but the data contains duplicates,
the categorical domain uses numerical index values instead of the actual values.`}),`
`,(0,o.jsxs)(t.p,{children:[`Both of these hooks will return `,(0,o.jsx)(t.code,{children:`undefined`}),` if called outside of a chart context or if the domain cannot be calculated.`]}),`
`,(0,o.jsxs)(t.p,{children:[`Both accept an optional `,(0,o.jsx)(t.code,{children:`axisId`}),` parameter to specify which axis to get the domain for.
If not provided, the default axis ID of `,(0,o.jsx)(t.code,{children:`0`}),` will be used.`]}),`
`,(0,o.jsx)(t.h2,{id:`example-usage`,children:`Example Usage`}),`
`,(0,o.jsx)(t.pre,{children:(0,o.jsx)(t.code,{className:`language-jsx`,children:`import React from 'react';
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
`})})]})}function a(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,o.jsx)(t,{...e,children:(0,o.jsx)(i,{...e})}):i(e)}var o;function s(){return(s=e((()=>{o=r(),t()})))()}s();export{a as default};