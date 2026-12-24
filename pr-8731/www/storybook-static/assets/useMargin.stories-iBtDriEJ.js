import{R as r}from"./iframe-Dg6jDXan.js";import{q as a,R as n}from"./zIndexSlice-Dchy3LlO.js";import{C as p}from"./ComposedChart-5edGhAdA.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as g}from"./Line-BxKBEYqB.js";import{X as d}from"./XAxis-BYByEN5e.js";import{Y as h}from"./YAxis-SnvbA67J.js";import{L as c}from"./Legend-Di4jb-48.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiBhyvLh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DKp3XMt9.js";import"./index-DZWARcSp.js";import"./index-OLu_TeLb.js";import"./RechartsWrapper-DBcuN6nl.js";import"./axisSelectors-BoTG70FL.js";import"./polarAxisSelectors-DMTMVoww.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAlrI6WW.js";import"./index-CD-pxFnu.js";import"./renderedTicksSlice-u332FGgp.js";import"./index-Dl_II9Pm.js";import"./fillDefinitions-CH4CeHni.js";import"./CartesianChart-CYefhguQ.js";import"./chartDataContext-aa6uI1_V.js";import"./CategoricalChart-yCReE4hO.js";import"./useIsDotOffScreen-BjhDGMx0.js";import"./dataEntryStyles-CBGrhyqd.js";import"./Label-B4XoEwHh.js";import"./Text-X9fIhw2k.js";import"./ZIndexLayer-Cpxiyw6s.js";import"./Layer-DkD5RcYD.js";import"./Curve-Duya9hoE.js";import"./types-DTtZ5WE9.js";import"./step-0wkHnQ4d.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bu5tOqxC.js";import"./ActivePoints-CzfwFvyo.js";import"./Dot-D0nneInK.js";import"./Symbols-CiBlb15K.js";import"./symbol-DWtr7AzD.js";import"./activeStyles-Dh_ghKCD.js";import"./ErrorBarContext-CskYbIRi.js";import"./SetGraphicalItem-DcUchZJp.js";import"./ActiveShapeUtils-GRDhgbrG.js";import"./useEffectiveDataKey-Gh39NDoc.js";import"./CartesianAxis-C8RtgaQ8.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const hr={title:"API/hooks/useMargin",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},t={name:"useMargin",render:o=>r.createElement(n,{width:o.width,height:o.height},r.createElement(p,{data:s,margin:o.margin},r.createElement(g,{dataKey:"pv"}),r.createElement(d,{dataKey:"name"}),r.createElement(h,null),r.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},cr=["UseMargin"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'useMargin',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as UseMargin,cr as __namedExportsOrder,hr as default};
